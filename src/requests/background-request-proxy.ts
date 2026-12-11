import * as CompileConfig from "../../config.json";
import Config from "../config";
import { getEffectiveServers } from "../config/serverPreferences";
import { SERVER_ROUTER_STORAGE_KEY } from "../config/serverConfig";
import { readResponseText } from "./readResponseText";
import { isFirefox, objectToURI } from "../utils/";
import { FIREFOX_DATA_PERMISSION_PREFIX, hasFirefoxDataPermission } from "../utils/firefoxDataPermissions";
import { isCommunityIdentityKey, validateCommunityIdentity } from "../utils/communityIdentity";
import { ServerRouter } from "./serverRouter";
import type { ServerRouterState } from "./serverRouter";
import type { RequestClientOptions } from "./type/requestType";
import { FetchResponse } from "./type/requestType";

/** 后台 HTTP 传输：GET 数据编码为查询参数，其他方法使用 JSON 请求体。 */
export async function sendRealRequestToCustomServer(
    type: string,
    url: string,
    data: Record<string, unknown> | null = {},
    headers: Record<string, string> = {},
    signal?: AbortSignal,
    clientOptions: RequestClientOptions = {}
): Promise<FetchResponse> {
    if (type.toLowerCase() === "get") {
        url = objectToURI(url, data, true);

        data = null;
    }

    const requestHeaders: Record<string, string> = {
        ...headers,
    };
    if (data) {
        requestHeaders["Content-Type"] = "application/json";
    }
    if (Object.keys(headers).length > 0) {
        requestHeaders["X-EXT-VERSION"] = chrome.runtime.getManifest().version;
    }

    const response = await fetch(url, {
        method: type,
        headers: requestHeaders,
        redirect: "follow",
        body: data ? JSON.stringify(data) : null,
        signal,
    });

    const retryAfter = response.headers.get("Retry-After");
    const retryHeader = retryAfter ? { retryAfter } : {};
    let responseText: string;
    if (clientOptions.maxResponseBytes !== undefined) {
        try {
            responseText = await readResponseText(response, clientOptions.maxResponseBytes);
        } catch (error) {
            if (signal?.aborted) throw error;
            // 保留已收到的 HTTP 状态；正文读取失败由路由的校验、重试和失败记录策略处理。
            return { responseText: "", status: response.status, ok: false, ...retryHeader };
        }
    } else {
        responseText = await response.text();
    }
    return { responseText, status: response.status, ok: response.ok, ...retryHeader };
}

async function getServerAddresses(): Promise<string[]> {
    await Config.ready;
    if (Config.config.testingServer) return [CompileConfig.testingServerAddress];

    const servers = getEffectiveServers();
    return [servers.primary, ...servers.mirrors];
}

export const serverRouter = new ServerRouter({
    getServerAddresses,
    executeRequest: (type, url, data, headers, signal, clientOptions) =>
        sendRealRequestToCustomServer(type, url, data, headers, signal, clientOptions),
    loadState: () =>
        new Promise((resolve) => {
            chrome.storage.local.get(SERVER_ROUTER_STORAGE_KEY, (items) => {
                resolve((items?.[SERVER_ROUTER_STORAGE_KEY] as ServerRouterState) ?? null);
            });
        }),
    saveState: (state) =>
        new Promise((resolve) => {
            chrome.storage.local.set({ [SERVER_ROUTER_STORAGE_KEY]: state }, resolve);
        }),
});

export async function getReadOnlyServerAddress(): Promise<string | null> {
    await Config.ready;
    if (Config.config.testingServer) return null;
    const address = getEffectiveServers().primary;
    try {
        const url = new URL(address);
        if (!(url.pathname.endsWith("/readonly") || url.pathname.endsWith("/community")) || url.username || url.password || url.search || url.hash) return null;
        if (url.protocol !== "https:" && !(url.protocol === "http:" && url.hostname === "127.0.0.1")) return null;
        return address;
    } catch {
        return null;
    }
}

const tokens = new Map<string,Promise<string>>();

// Applies an imported community identity (from a settings export): writes the
// keys and drops cached token promises so the imported token is used right
// away instead of after the next service-worker restart.
export async function importCommunityIdentity(input: unknown): Promise<boolean> {
    const identity = validateCommunityIdentity(input);
    if (Object.keys(identity).length === 0) return false;
    const existing = await chrome.storage.local.get(null);
    const staleKeys = Object.keys(existing ?? {}).filter(
        (key) => isCommunityIdentityKey(key) && !Object.prototype.hasOwnProperty.call(identity, key)
    );
    if (staleKeys.length > 0 && typeof chrome.storage.local.remove === "function") {
        await chrome.storage.local.remove(staleKeys);
    }
    await chrome.storage.local.set(identity);
    tokens.clear();
    return true;
}

function getCommunityToken(base: string): Promise<string> {
    if(tokens.has(base)) return tokens.get(base)!;
    const pending = (async () => {
        const key = base === "https://bili-community-segments-pilot-20261205.young-heart-7bbd.workers.dev/community" ? "bsbCommunityInstallToken" : "bsbCommunityInstallToken:" + base;
        const result = await chrome.storage.local.get(key);
        if (typeof result[key] === "string" && /^[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}$/.test(result[key])) return result[key];
        const token = crypto.randomUUID();
        await chrome.storage.local.set({ [key]: token });
        return token;
    })().catch(error => { tokens.delete(base); throw error; });
    tokens.set(base,pending); return pending;
}

async function forwardCommunityRequest(base: string, type: string, endpoint: string, payload: Record<string, unknown>): Promise<FetchResponse> {
    const deny = { responseText: "", status: 405, ok: false };
    if (!base.endsWith("/community")) return deny;
    const [route, query] = endpoint.split("?");
    if (route === "/api/userInfo" && type === "GET") {
        const data = await forwardCommunityRequest(base,"GET","/api/contributionStats",{year:Number(new Date(Date.now()+28800000).toISOString().slice(0,4))});
        if (!data.ok) return data;
        const info = JSON.parse(data.responseText);
        const key = "communityLocalName:"+base;
        const names = await chrome.storage.local.get(key);
        return {...data,responseText:JSON.stringify({userName:names[key] || info.userName,viewCount:info.lifetime.skips,minutesSaved:info.lifetime.savedMs/60000,segmentCount:info.lifetime.submissions,vip:false,permissions:{}})};
    }
    if (route === "/api/setUsername" && type === "POST") {
        const name = new URLSearchParams(query).get("username");
        if (!name || name.length>128) return {status:400,ok:false,responseText:"invalid name"};
        await chrome.storage.local.set({["communityLocalName:"+base]:name});
        return {status:200,ok:true,responseText:""};
    }
    const personal = type === "GET" && route === "/api/contributionStats";
    const nickname = type === "POST" && route === "/api/publicNickname";
    const board = type === "GET" && route === "/api/communityStats";
    const lookup = type === "GET" && /^\/api\/portVideo\/[a-f0-9]{4}$/.test(route);
    const port = type === "POST" && route === "/api/portVideo";
    const refresh = type === "POST" && route === "/api/updatePortedSegments";
    const hit = route === "/api/viewedVideoSponsorTime";
    if (!nickname && !lookup && !port && !refresh && !personal && !board && !(type === "POST" && (hit || route === "/api/skipSegments" || route === "/api/voteOnSponsorTime"))) return deny;
    const needsToken = !board && !hit && !lookup;
    if (needsToken && !await hasFirefoxDataPermission("authenticationInfo")) {
        return { status: 403, ok: false, responseText: `${FIREFOX_DATA_PERMISSION_PREFIX}authenticationInfo` };
    }
    if (nickname && payload.operation === "publish" && !await hasFirefoxDataPermission("personallyIdentifyingInfo")) {
        return { status: 403, ok: false, responseText: `${FIREFOX_DATA_PERMISSION_PREFIX}personallyIdentifyingInfo` };
    }
    try {
        const token = needsToken ? await getCommunityToken(base) : undefined;
        let body: Record<string, unknown> | undefined;
        if (personal) body = {token, year: payload.year, ...(payload.fields === "calendar" ? {fields:"calendar"} : {})};
        else if (nickname) body = {token,operation:payload.operation,...(payload.operation==="publish"?{nickname:payload.nickname}:{})};
        else if (refresh) body = {token,bvID:payload.videoID,cid:payload.cid,UUID:payload.UUID,biliDuration:payload.biliDuration,pageSource:payload.pageSource};
        else if (port) body = {token,bvID:payload.bvID,cid:payload.cid,ytbID:payload.ytbID,biliDuration:payload.biliDuration,pageSource:payload.pageSource};
        else if (board || lookup) body = undefined;
        else if (hit) body = {UUID: new URLSearchParams(query).get("UUID")};
        else if (route === "/api/skipSegments") {
            const rows = Array.isArray(payload.segments) ? payload.segments : [];
            body = { token, videoID: payload.videoID, cid: payload.cid, videoDuration: payload.videoDuration,
                segments: rows.map(({ segment, category, actionType }) => ({ segment, category, actionType })) };
        } else {
            const params = new URLSearchParams(query);
            const rawType = params.get("type");
            body = { token, UUID: params.get("UUID"), ...(rawType !== null ? { type: Number(rawType) } : { category: params.get("category") }) };
        }
        const result = await fetch(base + route, { method: board || lookup ? "GET" : "POST", body: JSON.stringify(body),
            headers: { "Content-Type": "application/json" }, credentials: "omit", referrerPolicy: "no-referrer",
            redirect: "error", signal: AbortSignal.timeout(6000) });
        let responseText = await readResponseText(result, personal ? 128 * 1024 : 32 * 1024);
        if (personal && result.ok) responseText = JSON.stringify({...JSON.parse(responseText), publicUserID:payload.publicUserID});
        return { responseText, status: result.status, ok: result.ok };
    } catch {
        return { responseText: "", status: 502, ok: false };
    }
}

export async function callAPI(
    type: string,
    endpoint: string,
    extraRequestData: Record<string, unknown> = {},
    skipServerCache: boolean = false,
    headers: Record<string, string> = {},
    clientOptions: RequestClientOptions = {}
): Promise<FetchResponse> {
    const isSkipReport = endpoint.split("?")[0] === "/api/viewedVideoSponsorTime";
    if (isSkipReport && !await hasFirefoxDataPermission("technicalAndInteraction")) {
        return { status: 403, ok: false, responseText: "" };
    }
    const bridge = await getReadOnlyServerAddress();
    if (!bridge && isFirefox() && !isSkipReport &&
        (type !== "GET" || Object.prototype.hasOwnProperty.call(extraRequestData, "userID") || new URLSearchParams(endpoint.split("?")[1]).has("userID")) &&
        !await hasFirefoxDataPermission("authenticationInfo")) {
        return { status: 403, ok: false, responseText: `${FIREFOX_DATA_PERMISSION_PREFIX}authenticationInfo` };
    }
    if (bridge) return forwardCommunityRequest(bridge, type, endpoint, extraRequestData);
    if (skipServerCache) {
        headers = { ...headers };
        headers["X-SKIP-CACHE"] = "1";
        headers["cache-control"] = "no-cache";
    }

    return serverRouter.request(type, endpoint, extraRequestData, headers, clientOptions);
}
