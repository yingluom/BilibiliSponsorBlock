import * as release from "../config/snapshotRelease.json";

// Pinned in the installed extension. Never use a digest supplied by the download host.
export const snapshotRelease = release;
export const snapshotFile = `public-skip-segments-${release.date}.zip`;

async function readArchive(response: Response): Promise<Uint8Array> {
    const size = response.headers.get("content-length");
    if (response.status !== 200 || !response.body || (size !== null && Number(size) > release.bytes)) {
        await response.body?.cancel();
        throw Error("Snapshot unavailable");
    }
    const bytes = new Uint8Array(release.bytes);
    const reader = response.body.getReader();
    let offset = 0;
    try {
        for (;;) {
            const { value, done } = await reader.read();
            if (done) break;
            if (value.length > release.bytes - offset) throw Error("Snapshot too large");
            bytes.set(value, offset);
            offset += value.length;
        }
    } finally {
        await reader.cancel();
    }
    if (offset !== release.bytes) throw Error("Incomplete snapshot");
    const digest = new Uint8Array(await crypto.subtle.digest("SHA-256", bytes));
    const hex = Array.from(digest, x => x.toString(16).padStart(2, "0")).join("");
    if (hex !== release.sha256) throw Error("Unexpected snapshot content");
    return bytes;
}

export async function downloadSnapshot(signal: AbortSignal, onAttempt: (host: string) => void) {
    for (const origin of release.origins) {
        if (signal.aborted) break;
        const controller = new AbortController();
        const cancel = () => controller.abort();
        const timer = setTimeout(cancel, 30000);
        signal.addEventListener("abort", cancel, { once: true });
        try {
            const url = new URL("/data/" + release.date + ".zip", origin);
            onAttempt(url.host);
            const response = await fetch(url.href, {
                credentials: "omit", referrerPolicy: "no-referrer", cache: "no-store",
                redirect: "error", signal: controller.signal,
            });
            const bytes = await readArchive(response);
            if (!signal.aborted && !controller.signal.aborted) return bytes;
        } catch {
            // A bad or unavailable copy must never reach the local importer.
        } finally {
            clearTimeout(timer);
            signal.removeEventListener("abort", cancel);
        }
    }
    throw Error("No verified snapshot");
}
