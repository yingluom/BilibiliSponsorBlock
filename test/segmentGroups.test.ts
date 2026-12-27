/** @jest-environment jsdom */
import { ActionType, SponsorHideType, SponsorSourceType, SponsorTime } from "../src/types";
import { groupSimilarSkips } from "../src/utils/segmentGroups";
import { installChromeMock, installCoreModuleMocks, makeVideo } from "./helpers/contentHarness";

function mark(UUID: string, start = 10, end = 20, overrides: Partial<SponsorTime> = {}): SponsorTime {
    return { UUID, segment: [start, end], cid: "1", category: "sponsor", actionType: ActionType.Skip,
        source: SponsorSourceType.Server, ...overrides } as SponsorTime;
}

const ids = (rows: SponsorTime[]) => rows.map(s => s.UUID);
const sample = [
    mark("A", 51.138, 65.063), mark("B", 51.142, 65.055),
    mark("C", 51.143, 65.061), mark("D", 54.404, 62),
];

test("three matching community skips share a group and the shorter contained clip stays independent", () => {
    const before = JSON.stringify(sample);
    expect(groupSimilarSkips(sample).map(ids)).toEqual([["A", "B", "C"], ["D"]]);
    expect(JSON.stringify(sample)).toBe(before);
    expect(groupSimilarSkips(sample).flat()[1]).toBe(sample[1]);
});

test("group members must match each other, including when the bridging interval appears first", () => {
    const a = mark("A"), b = mark("B", 10.7, 20.7), c = mark("C", 11.4, 21.4);
    for (const rows of [[a,b,c], [b,c,a], [c,b,a]]) {
        const groups = groupSimilarSkips(rows);
        expect(groups).toHaveLength(2);
        expect(groups.some(g => g.includes(a) && g.includes(c))).toBe(false);
    }
});

test("both overlaps and both boundaries matter, including for short and adjacent intervals", () => {
    for (const [a,b] of [
        [mark("A", 1, 2), mark("B", 1.2, 2)],
        [mark("A", 0, 100), mark("B", 1.1, 100)],
        [mark("A", 0, 100), mark("B", 0, 98.9)],
        [mark("A"), mark("B", 20, 30)],
        [mark("A"), mark("B", 10, NaN)],
    ]) expect(groupSimilarSkips([a,b])).toHaveLength(2);
    expect(groupSimilarSkips([mark("A"), mark("B", 11, 21)])).toHaveLength(1);
});

test("each part, category, action, visibility and source has its own controls", () => {
    const variants = [
        { cid: "2" }, { cid: undefined }, { category: "selfpromo" },
        ...[ActionType.Poi, ActionType.Full, ActionType.Mute].map(actionType => ({ actionType })),
        ...[SponsorHideType.Downvoted, SponsorHideType.MinimumDuration, SponsorHideType.Hidden].map(hidden => ({ hidden })),
        ...[SponsorSourceType.Danmaku, SponsorSourceType.UploaderRule, SponsorSourceType.YouTube, SponsorSourceType.Local].map(source => ({ source })),
    ] as Partial<SponsorTime>[];
    for (const variant of variants) {
        const rows = [mark("A"), mark("B", 10, 20, variant)];
        expect(groupSimilarSkips(rows)).toHaveLength(2);
    }
});

async function setup() {
    jest.resetModules();
    installChromeMock();
    const post = jest.fn().mockResolvedValue({});
    installCoreModuleMocks(makeVideo(), { asyncRequestToServerMock: post });
    const { default: Config } = await import("../src/config");
    const { contentState } = await import("../src/content/state");
    const { recordSkippedSegments, resetSponsorSkipped } = await import("../src/content/skipScheduler");
    const record = (rows: SponsorTime[], full = true) => recordSkippedSegments(rows, () => 12, full);
    return { record, resetSponsorSkipped, post, config: Config.config, contentState };
}

test("one report per near-identical group, one local action, all UUIDs remembered on replay", async () => {
    const { record, post, resetSponsorSkipped, config } = await setup();
    record(sample);
    record([sample[1], sample[2]]);
    expect(post.mock.calls).toEqual([["POST", "/api/viewedVideoSponsorTime?UUID=A"], ["POST", "/api/viewedVideoSponsorTime?UUID=D"]]);
    expect(config.skipCount).toBe(1);
    expect(config.minutesSaved).toBeCloseTo(0.2);
    resetSponsorSkipped();
    record([sample[1]]);
    expect(post).toHaveBeenCalledTimes(3);
    expect(config.skipCount).toBe(2);
});

test("a counted bridge cannot swallow a new segment in another action", async () => {
    const { record, post, config } = await setup();
    const b = mark("B", 10.7, 20.7);
    record([mark("A"), b]);
    record([b, mark("C", 11.4, 21.4)]);
    expect(post.mock.calls.map(call => call[1].split("=")[1])).toEqual(["A", "C"]);
    expect(config.skipCount).toBe(2);
});

test("privacy, cached responses, partial skips and non-reportable sources keep existing restrictions", async () => {
    const { record, post, config, contentState } = await setup();
    config.trackViewCount = false;
    record(sample);
    config.trackViewCount = true;
    Object.assign(chrome.extension, { inIncognitoContext: true });
    record(sample);
    expect(config.skipCount).toBe(0);
    Object.assign(chrome.extension, { inIncognitoContext: false });
    contentState.usingCachedSegments = true;
    record(sample);
    contentState.usingCachedSegments = false;
    record([mark("partial")], false);
    record([SponsorSourceType.Local, SponsorSourceType.UploaderRule, SponsorSourceType.Danmaku]
        .map(source => mark(String(source), 10, 20, { source })));
    expect(post).not.toHaveBeenCalled();
});
