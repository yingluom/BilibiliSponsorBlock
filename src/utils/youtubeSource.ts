import type { YTID } from "../types";

export function validateYoutubeID(id: string): id is YTID {
    return typeof id === "string" && /^[A-Za-z0-9_-]{11}$/.test(id);
}

export function parseYoutubeID(input: string): YTID | null {
    let text = input.trim();
    if (validateYoutubeID(text)) return text;
    // A fully encoded share link is allowed. Do not decode query parameters twice.
    if (/^https?%3a/i.test(text)) {
        try { text = decodeURIComponent(text); } catch { return null; }
    }
    if (/^(?:(?:www|m|music)\.)?(?:youtube\.com|youtu\.be)\//i.test(text)) text = "https://" + text;
    return parseYouTubeVideoIDFromURL(text);
}

export function parseYouTubeVideoIDFromURL(value: string): YTID | null {
    let url: URL;
    try { url = new URL(value); } catch { return null; }
    if (!/^https?:$/.test(url.protocol) || url.username || url.password || url.port) return null;
    let id: string | null;
    if (url.hostname === "youtu.be") {
        id = url.pathname.match(/^\/([\w-]{11})\/?$/)?.[1];
    } else if (/^(?:(?:www|m|music)\.)?youtube\.com$/.test(url.hostname)) {
        if (url.pathname === "/tv" && url.hash.startsWith("#/watch?")) {
            url = new URL("/tv" + url.hash.slice(1), url.origin);
        }
        if (/^\/(?:tv\/)?watch\/?$/.test(url.pathname)) {
            const ids = url.searchParams.getAll("v");
            id = ids.length === 1 ? ids[0] : null;
        } else {
            id = url.pathname.match(/^\/(?:shorts|live|embed)\/([\w-]{11})\/?$/)?.[1];
        }
    }
    return validateYoutubeID(id) ? id : null;
}
