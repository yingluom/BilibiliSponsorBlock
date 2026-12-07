import { uiMessage } from "../utils/uiLocale";
import { version } from "../../manifest/manifest.json";

export const communityReleaseTag = `community-${version}`;
const repository = "yingluom/BilibiliSponsorBlock";
const storeItemId = "jknlpoolafhfiiokeflifkdkdpngmbbe";
function isChromeStoreInstall(): boolean {
    return typeof chrome !== "undefined" && chrome.runtime?.id === storeItemId &&
        chrome.runtime.getManifest().update_url === "https://clients2.google.com/service/update2/crx";
}

const assetName = "Chrome-community-stats.zip";
export const latestReleaseApi = `https://api.github.com/repos/${repository}/releases/latest`;

function versionParts(tag: unknown): number[] | null {
    if (typeof tag !== "string") return null;
    const match = /^community-(\d{1,6})\.(\d{1,6})\.(\d{1,6})(?:-r(\d{1,6}))?$/.exec(tag);
    return match?.[0] === tag ? [Number(match[1]), Number(match[2]), Number(match[3]), Number(match[4] ?? 0)] : null;
}

type Release = { tag_name?: unknown; draft?: unknown; prerelease?: unknown; assets?: unknown };
type Update = { kind: "error" | "current" | "ahead" } | { kind: "available"; tag: string; url: string };

export function inspectRelease(value: unknown): Update {
    if (!value || typeof value !== "object") return { kind: "error" };
    const release = value as Release;
    const tag = release.tag_name;
    const remote = versionParts(tag);
    if (!remote || typeof tag !== "string" || release.draft !== false ||
        release.prerelease !== false || !Array.isArray(release.assets)) return { kind: "error" };
    const url = `https://github.com/${repository}/releases/download/${tag}/${assetName}`;
    if (!release.assets.some(asset => asset?.name === assetName &&
        asset?.state === "uploaded" && asset?.browser_download_url === url)) return { kind: "error" };
    const local = versionParts(communityReleaseTag);
    const difference = remote.map((part, i) => part - local[i]).find(part => part !== 0) ?? 0;
    if (difference > 0) return { kind: "available", tag, url };
    return { kind: difference < 0 ? "ahead" : "current" };
}

const updateCacheKey = "communityLatestRelease";
const hour = 60 * 60 * 1000;

async function fetchGitHubUpdate(): Promise<Update> {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 8000);
    try {
        const response = await fetch(latestReleaseApi, {
            credentials: "omit", redirect: "error", referrerPolicy: "no-referrer",
            signal: controller.signal,
        });
        return response.ok ? inspectRelease(await response.json()) : { kind: "error" };
    } catch {
        return { kind: "error" };
    } finally {
        clearTimeout(timeout);
    }
}

type PopupUpdate = { tag: string; releaseUrl: string };
type StoredUpdate = { checkedAt: number; version: string; tag?: string; retry?: boolean };

export async function getPopupUpdate(): Promise<PopupUpdate | null> {
    if (isChromeStoreInstall()) return null;
    let cached: StoredUpdate | undefined;
    try {
        const storage = await chrome.storage.local.get(updateCacheKey);
        cached = storage[updateCacheKey] as StoredUpdate | undefined;
    } catch {
        // A closed or unavailable extension session may not have local storage.
        return null;
    }

    const now = Date.now();
    let tag = cached?.tag;
    if (cached?.version !== version || !(cached.checkedAt <= now && now - cached.checkedAt < hour * (cached.retry ? 1 : 24))) {
        const update = await fetchGitHubUpdate();
        tag = update.kind === "available" ? update.tag : undefined;
        const check: StoredUpdate = { checkedAt: now, version, retry: update.kind === "error", ...(tag ? { tag } : {}) };
        await chrome.storage.local.set({ [updateCacheKey]: check }).catch(() => undefined);
    }
    const remote = versionParts(tag);
    const local = versionParts(communityReleaseTag);
    if (!remote || (remote.map((value, i) => value - local[i]).find(delta => delta !== 0) ?? 0) <= 0) return null;
    return { tag, releaseUrl: `https://github.com/${repository}/releases/tag/${tag}` };
}

export function setupGitHubUpdate(): void {
    const button = document.querySelector<HTMLButtonElement>("#communityUpdateCheck");
    if (!button) return;
    const status = document.querySelector<HTMLElement>("#communityUpdateStatus");
    const download = document.querySelector<HTMLAnchorElement>("#communityUpdateDownload");

    if (isChromeStoreInstall()) {
        button.hidden = true;
        download.href = "https://chromewebstore.google.com/detail/" + storeItemId;
        download.textContent = uiMessage("communityStoreLink");
        download.hidden = false;
        status.textContent = uiMessage("communityStoreUpdates");
        const help = button.parentElement?.querySelector("details");
        if (help) help.hidden = true;
        return;
    }

    button.addEventListener("click", async () => {
        button.disabled = true;
        download.hidden = true;
        download.removeAttribute("href");
        status.textContent = uiMessage("communityUpdateChecking");
        try {
            const result = await fetchGitHubUpdate();
            if (result.kind === "available" && "url" in result) {
                status.textContent = uiMessage("communityUpdateAvailable", result.tag);
                download.href = result.url;
                download.hidden = false;
            } else {
                status.textContent = uiMessage(result.kind === "current" ? "communityUpdateCurrent" :
                    result.kind === "ahead" ? "communityUpdateAhead" : "communityUpdateError");
            }
        } finally {
            button.disabled = false;
        }
    });
}
