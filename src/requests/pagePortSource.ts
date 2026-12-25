import { parseYouTubeVideoIDFromURL } from "../utils/youtubeSource";

// Only a unique source in this page's description can establish a match.
// Never trust an ID provided by another installation as evidence of a link.
export function pagePortSource(): string | null {
    const node = document.querySelector(".basic-desc-info .desc-info-text") || document.querySelector("#v_desc .desc-info-text");
    if (!node) return null;
    const links = Array.from((node.textContent || "").matchAll(/https?:\/\/[^\s<>"，。；、]+/gi),
        match => match[0].replace(/[)）\]】.!！,;]+$/, ""));
    for (const anchor of Array.from(node.querySelectorAll("a"))) links.push(anchor.href);
    const ids = new Set<string>();
    for (const text of links) {
        const id = parseYouTubeVideoIDFromURL(text);
        if (id) ids.add(id);
        if (ids.size > 1) return null;
    }
    return ids.size === 1 ? [...ids][0] : null;
}
