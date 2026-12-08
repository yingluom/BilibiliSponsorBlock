import { getSegmentsBackground } from "../src/requests/background/segmentRequest";
import { segmentsCache } from "../src/requests/background/backgroundCache";

jest.mock("../src/config", () => ({ __esModule: true, default: {
    ready: Promise.resolve(),
    config: {
        enableCache: true,
        muteSegments: false,
        fullVideoSegments: false,
        categorySelections: [{ name: "sponsor" }],
    },
} }));
jest.mock("../src/config/categoryConfig", () => ({ isCategoryEnabled: () => true }));
jest.mock("../src/requests/background-request-proxy", () => ({
    callAPI: jest.fn(),
    getReadOnlyServerAddress: async () => "https://test.invalid/community",
}));
jest.mock("../src/utils/hash", () => ({
    getVideoIDHash: async (value: string) => "hash-" + value.replace(/[^A-Za-z0-9]/g, "").slice(0, 24),
}));
jest.mock("../src/requests/background/backgroundCache", () => {
    const store = new Map<string, unknown>();
    return {
        segmentsCache: {
            get: async (key: string) => store.get(key),
            set: async (key: string, value: unknown) => { store.set(key, value); },
            delete: async (key: string) => { store.delete(key); },
            clear: async () => { store.clear(); },
            __store: store,
        },
    };
});

const store = (segmentsCache as unknown as { __store: Map<string, unknown> }).__store;
const VIDEO_ID = "BV1test0000+12345" as never;
const BODY = JSON.stringify([{
    videoID: "BV1test0000", category: "sponsor", startTime: 10, endTime: 20,
    actionType: "skip", UUID: "segment-uuid-1234",
}]);

const fetchMock = jest.fn();
global.fetch = fetchMock as unknown as typeof fetch;

beforeEach(() => {
    jest.useFakeTimers().setSystemTime(new Date("2026-12-08T12:00:00+09:00"));
    store.clear();
    fetchMock.mockReset().mockImplementation(async () => new Response(BODY, { status: 200 }));
});
afterEach(() => jest.useRealTimers());

test("fresh exact cache is served without a network round trip", async () => {
    const first = await getSegmentsBackground(VIDEO_ID);
    expect(first.segments).toHaveLength(1);
    expect(first.usingCachedSegments).toBeFalsy();
    expect(fetchMock).toHaveBeenCalledTimes(1);

    const second = await getSegmentsBackground(VIDEO_ID);
    expect(second.segments).toHaveLength(1);
    expect(second.usingCachedSegments).toBe(true);
    expect(fetchMock).toHaveBeenCalledTimes(1);
});

test("cache older than five minutes is refreshed", async () => {
    await getSegmentsBackground(VIDEO_ID);
    jest.setSystemTime(new Date("2026-12-08T12:06:00+09:00"));
    const refreshed = await getSegmentsBackground(VIDEO_ID);
    expect(refreshed.usingCachedSegments).toBeFalsy();
    expect(fetchMock).toHaveBeenCalledTimes(2);
});

test("ignoreCache bypasses fresh cache", async () => {
    await getSegmentsBackground(VIDEO_ID);
    await getSegmentsBackground(VIDEO_ID, true);
    expect(fetchMock).toHaveBeenCalledTimes(2);
});

test("server failure still falls back to stale cache", async () => {
    await getSegmentsBackground(VIDEO_ID);
    jest.setSystemTime(new Date("2026-12-08T12:30:00+09:00"));
    fetchMock.mockImplementation(async () => new Response("down", { status: 503 }));
    const result = await getSegmentsBackground(VIDEO_ID);
    expect(result.segments).toHaveLength(1);
    expect(result.usingCachedSegments).toBe(true);
    expect(result.status).toBe(503);
});

test("old-format cache entries without fetchedAt are refreshed, then usable as fallback", async () => {
    // Seed an entry in the pre-fetchedAt shape under the exact key.
    await getSegmentsBackground(VIDEO_ID);
    const key = [...store.keys()].find((k) => k.startsWith("exact:"))!;
    store.set(key, { responseText: BODY, status: 200, ok: true });

    const refreshed = await getSegmentsBackground(VIDEO_ID);
    expect(fetchMock).toHaveBeenCalledTimes(2);
    expect(refreshed.usingCachedSegments).toBeFalsy();

    store.set(key, { responseText: BODY, status: 200, ok: true });
    fetchMock.mockImplementation(async () => new Response("down", { status: 500 }));
    const fallback = await getSegmentsBackground(VIDEO_ID);
    expect(fallback.segments).toHaveLength(1);
    expect(fallback.usingCachedSegments).toBe(true);
});
