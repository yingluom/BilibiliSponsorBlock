import type { BrowserContext } from "@playwright/test";

export type MockVideoLabel = {
    videoID: string;
    category: string;
};

export type MockSponsorSegment = {
    segment: [number, number];
    UUID: string;
    category: string;
    actionType: "skip" | "mute" | "full" | "poi";
    cid: string;
    videoDuration: number;
};

export async function routeMockSponsorSegments(
    context: BrowserContext,
    bvid: string,
    segments: MockSponsorSegment[]
): Promise<void> {
    await context.route("https://bsbsb.top/api/skipSegments/**", async (route) => {
        await route.fulfill({
            status: 200,
            contentType: "application/json; charset=utf-8",
            body: JSON.stringify([{ videoID: bvid, segments }]),
        });
    });

    await context.route("**/community/api/segments**", async (route) => {
        const reqBv = new URL(route.request().url()).searchParams.get("bv");
        if (reqBv && reqBv !== bvid) {
            await route.fallback();
            return;
        }
        const exactSegments = segments.map((item) => {
            const sanitized = item.UUID.replace(/[^A-Za-z0-9_-]/g, "_");
            const uuid = sanitized.length >= 12 ? sanitized.slice(0, 220) : sanitized.padEnd(12, "0");
            const startTime = item.segment[0];
            const endTime = item.actionType === "poi" || item.actionType === "full" ? startTime : item.segment[1];
            return {
                videoID: bvid,
                startTime,
                endTime,
                UUID: uuid,
                category: item.category,
                actionType: item.actionType,
                cid: item.cid,
            };
        });
        await route.fulfill({
            status: 200,
            contentType: "application/json; charset=utf-8",
            body: JSON.stringify(exactSegments),
        });
    });
}

export async function routeMockVideoLabels(
    context: BrowserContext,
    labels: MockVideoLabel[],
    onRequest?: (url: string) => void
): Promise<void> {
    await context.route("https://bsbsb.top/api/videoLabels/**", async (route) => {
        onRequest?.(route.request().url());
        await route.fulfill({
            status: 200,
            contentType: "application/json; charset=utf-8",
            body: JSON.stringify(
                labels.map(({ videoID, category }) => ({
                    videoID,
                    segments: [{ category }],
                }))
            ),
        });
    });
}
