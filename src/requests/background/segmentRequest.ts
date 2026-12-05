import Config from "../../config";
import { isCategoryEnabled } from "../../config/categoryConfig";
import { ActionType, BVID, Category, CID, NewVideoID, SegmentUUID, SponsorSourceType, SponsorTime, SponsorTimeHashedID } from "../../types";
import { getVideoIDHash } from "../../utils/hash";
import { parseBvidAndCidFromVideoId } from "../../utils/videoIdUtils";
import { callAPI, getReadOnlyServerAddress } from "../background-request-proxy";
import { readResponseText } from "../readResponseText";
import { FetchResponse, SegmentResponse } from "../type/requestType";
import { segmentsCache } from "./backgroundCache";

function getEnabledActionTypes(forceFullVideo = false): ActionType[] {
    const actionTypes = [ActionType.Skip, ActionType.Poi];
    if (Config.config.muteSegments) {
        actionTypes.push(ActionType.Mute);
    }
    if (Config.config.fullVideoSegments || forceFullVideo) {
        actionTypes.push(ActionType.Full);
    }
    return actionTypes;
}

async function fetchSegmentsByHash(
    hashPrefix: string,
    ignoreCache: boolean
): Promise<FetchResponse> {
    if (ignoreCache) {
        await segmentsCache.delete(hashPrefix);
    } else {
        const cachedData = await segmentsCache.get(hashPrefix, true);
        if (cachedData) {
            return cachedData;
        }
    }

    const response = await callAPI("GET", `/api/skipSegments/${hashPrefix}`, {}, ignoreCache);
    if (response.status == 200 || response.status == 404) {
        await segmentsCache.set(hashPrefix, response);
    }
    return response;
}

async function fetchReadOnlySegments(
    address: string, bvId: BVID, cid: CID, categories: string[], ignoreCache: boolean, portSource?:string, playerDuration?:number
): Promise<SegmentResponse> {
    try {
        const url = new URL(address + "/api/segments");
        url.search = new URLSearchParams({ bv: bvId, cid }).toString();
        if(address.endsWith("/community") && /^[A-Za-z0-9_-]{11}$/.test(portSource||"") && Number.isFinite(playerDuration) && playerDuration>0){url.searchParams.set("source",portSource);url.searchParams.set("duration",String(playerDuration));}
        const response = await fetch(url, {
            credentials: "omit",
            referrerPolicy: "no-referrer",
            redirect: "error",
            cache: ignoreCache ? "reload" : "default",
            signal: AbortSignal.timeout(6000),
        });
        if (!response.ok) return { segments: null, status: response.status };
        const rows: unknown = JSON.parse(await readResponseText(response, 128 * 1024));
        if (!Array.isArray(rows)) return { segments: null, status: 502 };
        const community = address.endsWith("/community");
        const rawSegments = (await Promise.all(rows.map(async (row): Promise<SponsorTime | null> => {
            if (!row || row.videoID !== bvId || typeof row.category !== "string" || !/^[a-z_]{1,32}$/.test(row.category) ||
                typeof row.startTime !== "number" || typeof row.endTime !== "number" || !Number.isFinite(row.startTime) ||
                !Number.isFinite(row.endTime) || row.startTime < 0) return null;
            const action = community ? row.actionType as ActionType : ActionType.Skip;
            if (!Object.values(ActionType).includes(action) ||
                ((action === ActionType.Poi || action === ActionType.Full) ? row.startTime !== row.endTime : row.endTime <= row.startTime)) return null;
            if (community && (typeof row.UUID !== "string" || !/^[A-Za-z0-9_-]{12,220}$/.test(row.UUID))) return null;
            return { category: row.category as Category,
                segment: action === ActionType.Poi ? [row.startTime] : [row.startTime, row.endTime],
                actionType: action, cid,
                UUID: (community ? row.UUID : await getVideoIDHash(JSON.stringify([bvId, cid, row.startTime, row.endTime, row.category]))) as SegmentUUID,
                source: SponsorSourceType.Server };
        }))).filter((row): row is SponsorTime => row !== null);
        return { status: rawSegments.length ? 200 : 404, rawSegments,
            segments: rawSegments.filter(segment => categories.includes(segment.category) && getEnabledActionTypes().includes(segment.actionType))
                .sort((a, b) => a.segment[0] - b.segment[0]) };
    } catch {
        return { segments: null, status: 502 };
    }
}

export async function getSegmentsBackground(
    videoID: NewVideoID,
    ignoreCache: boolean = false, portSource?:string, playerDuration?:number
): Promise<SegmentResponse> {
    const { bvId, cid } = parseBvidAndCidFromVideoId(videoID);
    if (!bvId) {
        return { segments: null, status: 404 };
    }

    const categories: string[] = Config.config.categorySelections.filter(isCategoryEnabled).map((category) => category.name);
    const address = await getReadOnlyServerAddress();
    if (address) return cid ? fetchReadOnlySegments(address, bvId, cid, categories, ignoreCache, portSource, playerDuration) : { segments: null, status: 404 };
    const hashPrefix = (await getVideoIDHash(bvId)).slice(0, 4);
    const response = await fetchSegmentsByHash(hashPrefix, ignoreCache);

    const responseSegments: SegmentResponse = { segments: null, status: response.status };
    if (!response?.ok) {
        return responseSegments;
    }

    const allSegments: SponsorTimeHashedID[] = JSON.parse(response?.responseText);

    for (const segmentResponse of allSegments) {
        const segment = segmentResponse.segments
            ?.filter(
                (segment: SponsorTime) =>
                    getEnabledActionTypes().includes(segment.actionType) && categories.includes(segment.category)
            )
            ?.map((segment: SponsorTime) => ({
                ...segment,
                source: SponsorSourceType.Server,
            }))
            ?.sort((a: SponsorTime, b: SponsorTime) => a.segment[0] - b.segment[0]);

        if (bvId == segmentResponse.videoID) {
            responseSegments.segments = segment;
            responseSegments.rawSegments = segmentResponse.segments?.map(s => ({ ...s, source: SponsorSourceType.Server }));
        }
    }

    return responseSegments;
}
