import {
    buildUploaderSkipSegments,
    getUploaderSkipRule,
    normalizeUploaderSkipRules,
    removeUploaderSkipRule,
    upsertUploaderSkipRule,
} from "../src/config/uploaderSkipRules";
import { ActionType, CID, Category, SponsorHideType, SponsorSourceType, SponsorTime } from "../src/types";

describe("uploaderSkipRules", () => {
    const cid = "987654" as CID;

    test("normalizes valid rules and drops invalid or zero-duration entries", () => {
        const result = normalizeUploaderSkipRules([
            { uploaderID: "12345", uploaderName: " 测试UP ", introSeconds: 15, outroSeconds: 0, enabled: true },
            { uploaderID: "bad-id", introSeconds: 10, outroSeconds: 10, enabled: true },
            { uploaderID: "999", introSeconds: 0, outroSeconds: 0, enabled: true },
            { uploaderID: "12345", uploaderName: "Updated UP", introSeconds: 12.34, outroSeconds: 9999, enabled: false },
        ]);

        expect(result).toEqual([
            { uploaderID: "12345", uploaderName: "Updated UP", introSeconds: 12.3, outroSeconds: 3600, enabled: false },
        ]);
    });

    test("upserts and removes rules by uploaderID", () => {
        const afterAdd = upsertUploaderSkipRule([], {
            uploaderID: "42",
            uploaderName: "Creator",
            introSeconds: 10,
            outroSeconds: 20,
            enabled: true,
        });
        expect(getUploaderSkipRule(afterAdd, "42")?.introSeconds).toBe(10);

        const afterZero = upsertUploaderSkipRule(afterAdd, {
            uploaderID: "42",
            introSeconds: 0,
            outroSeconds: 0,
            enabled: true,
        });
        expect(afterZero).toEqual([]);

        const afterRemove = removeUploaderSkipRule(afterAdd, "42");
        expect(afterRemove).toEqual([]);
    });

    test("generates intro and outro segments with short-video and server-overlap guards", () => {
        const rule = {
            uploaderID: "777",
            uploaderName: "Demo",
            introSeconds: 15,
            outroSeconds: 20,
            enabled: true,
        };

        const segments = buildUploaderSkipSegments(rule, cid, 120, []);
        expect(segments).toHaveLength(2);
        expect(segments[0]).toMatchObject({
            segment: [0, 15],
            category: "intro",
            actionType: ActionType.Skip,
            source: SponsorSourceType.UploaderRule,
        });
        expect(segments[1]).toMatchObject({
            segment: [100, 120],
            category: "outro",
            actionType: ActionType.Skip,
            source: SponsorSourceType.UploaderRule,
        });

        // Short video should not skip the entire playback
        expect(buildUploaderSkipSegments(rule, cid, 14, [])).toEqual([]);

        // Visible server intro segment already covers [0, 16], so intro rule yields
        const existingServer: SponsorTime[] = [
            {
                cid,
                segment: [0, 16],
                UUID: "server-intro-1" as SponsorTime["UUID"],
                category: "intro" as Category,
                actionType: ActionType.Skip,
                source: SponsorSourceType.Server,
                hidden: SponsorHideType.Visible,
            },
        ];
        const deferred = buildUploaderSkipSegments(rule, cid, 120, existingServer);
        expect(deferred).toHaveLength(1);
        expect(deferred[0].category).toBe("outro");
    });
});
