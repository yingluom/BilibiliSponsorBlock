/** @jest-environment node */
import Config from "../src/config";
import { NewVideoID } from "../src/types";
import { segmentsCache, videoLabelCache } from "../src/requests/background/backgroundCache";
import { clearSegmentsCacheBackground, getSegmentsBackground } from "../src/requests/background/segmentRequest";
import { getVideoLabelBackground } from "../src/requests/background/videoLabelRequest";

jest.mock("../src/config", () => ({
    __esModule: true,
    default: {
        ready: Promise.resolve(),
        config: {
            enableCache: true,
            categorySelections: [{ name: "sponsor" }, { name: "intro" }],
            serverPreferences: { primary: "", followOfficial: false, added: [], excludedIds: [] },
        },
    },
}));
jest.mock("../src/requests/background/backgroundCache", () => {
    function cache() {
        const entries = new Map<string, unknown>();
        return {
            get: jest.fn(async (key: string) => entries.get(key)),
            set: jest.fn(async (key: string, value: unknown) => { entries.set(key, value); }),
            delete: jest.fn(async (key: string) => { entries.delete(key); }),
            clear: async () => { entries.clear(); },
        };
    }
    return { segmentsCache: cache(), videoLabelCache: cache() };
});

const videoID = "BV1MAe8zYEch";
const part = (videoID + "+123") as NewVideoID;
const first = "https://first.test";
const second = "https://second.test";
const preferences = Config.config.serverPreferences;
const originalFetch = global.fetch;

function answer(category: string) {
    return new Response(JSON.stringify([{
        videoID,
        segments: [{ category, cid: "123", actionType: "skip", segment: [10, 20], UUID: "example-uuid" }],
    }]));
}

async function categories(privateTab = false, refresh = false) {
    const [segments, label] = await Promise.all([
        getSegmentsBackground(part, refresh, undefined, undefined, privateTab),
        getVideoLabelBackground(part, refresh, privateTab),
    ]);
    return [segments.segments?.[0].category, label];
}

beforeEach(async () => {
    preferences.primary = first;
    preferences.added = [];
    await Promise.all([segmentsCache.clear(), videoLabelCache.clear()]);
    jest.clearAllMocks();
    (global as unknown as { chrome: unknown }).chrome = {
        runtime: { getManifest: () => ({ version: "test" }) },
        storage: { local: {
            get: (_key: string, callback: (result: object) => void) => callback({}),
            set: (_value: object, callback: () => void) => callback(),
        } },
    };
    global.fetch = jest.fn(async (url, options) => answer(
        String(url).startsWith(second) || options?.cache === "no-store" ? "intro" : "sponsor"
    ));
});
afterEach(() => { global.fetch = originalFetch; });

test("legacy segments and labels use a separate cache for each server configuration", async () => {
    expect(await categories()).toEqual(["sponsor", "sponsor"]);
    expect(await categories()).toEqual(["sponsor", "sponsor"]);
    expect(global.fetch).toHaveBeenCalledTimes(2);
    preferences.primary = second;
    expect(await categories()).toEqual(["intro", "intro"]);
    preferences.added = [first];
    expect(await categories()).toEqual(["intro", "intro"]);
    expect(global.fetch).toHaveBeenCalledTimes(6);
    await clearSegmentsCacheBackground(part);
    expect(await categories()).toEqual(["intro", "intro"]);
    expect(global.fetch).toHaveBeenCalledTimes(7);
    expect(segmentsCache.set).toHaveBeenCalledWith(expect.stringMatching(/^legacy:[a-f0-9]{64}$/), expect.anything());
    preferences.primary = first;
    preferences.added = [];
    expect(await categories()).toEqual(["sponsor", "sponsor"]);
    expect(global.fetch).toHaveBeenCalledTimes(7);
});

test("private lookups and refreshes bypass normal label and segment buckets without evicting them", async () => {
    expect(await categories()).toEqual(["sponsor", "sponsor"]);
    jest.clearAllMocks();
    expect(await categories(true)).toEqual(["intro", "intro"]);
    expect(await categories(true, true)).toEqual(["intro", "intro"]);
    await clearSegmentsCacheBackground(part, true);
    for (const cache of [segmentsCache, videoLabelCache]) {
        expect(cache.get).not.toHaveBeenCalled();
        expect(cache.set).not.toHaveBeenCalled();
        expect(cache.delete).not.toHaveBeenCalled();
    }
    expect(await categories()).toEqual(["sponsor", "sponsor"]);
    expect(global.fetch).toHaveBeenCalledTimes(4);
});

test("late responses after a manual server switch are neither displayed nor stored", async () => {
    const releases: (() => void)[] = [];
    let started: () => void;
    const pending = new Promise<void>(resolve => { started = resolve; });
    global.fetch = jest.fn(() => new Promise<Response>(resolve => {
        releases.push(() => resolve(answer("sponsor")));
        if (releases.length === 2) started();
    }));
    const reading = categories();
    await pending;
    preferences.primary = second;
    releases.forEach(release => release());
    expect(await reading).toEqual([undefined, null]);
    expect(segmentsCache.set).not.toHaveBeenCalled();
    expect(videoLabelCache.set).not.toHaveBeenCalled();
});
