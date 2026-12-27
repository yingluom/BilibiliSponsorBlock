import {
    addMirrorServerAddress,
    isPublicMirrorRequest,
    isRetryableReadRequest,
    removeMirrorServerAddress,
} from "../src/config/serverConfig";

describe("server address utilities", () => {
    test("does not add a duplicate mirror with different trailing slashes", () => {
        const configuredMirrors = ["https://mirror.custom.test/"];
        expect(addMirrorServerAddress(configuredMirrors, "https://mirror.custom.test")).toBe(
            configuredMirrors
        );
    });

    test("removes mirrors by their normalized address", () => {
        expect(
            removeMirrorServerAddress(
                ["https://mirror.custom.test/", "https://other-mirror.test"],
                "https://mirror.custom.test"
            )
        ).toEqual(["https://other-mirror.test"]);
    });

    test.each([
        "/api/skipSegments/abcd",
        "/api/videoLabels/abcd",
        "/api/chapterNames",
        "/api/lockCategories/abcd",
        "/api/portVideo/abcd",
    ])("allows retrying the safe read endpoint %s", (endpoint) => {
        expect(isRetryableReadRequest("GET", endpoint)).toBe(true);
    });

    test.each([
        ["GET", "/api/userInfo"],
        ["GET", "/api/getUsername?userID=test"],
        ["GET", "/api/contributionStats"],
        ["GET", "/api/viewedVideoSponsorTime?UUID=test"],
        ["GET", "/api/voteOnSponsorTime?UUID=test"],
        ["POST", "/api/userInfo"],
        ["POST", "/api/skipSegments/abcd"],
    ])("does not retry the side-effect request %s %s", (type, endpoint) => {
        expect(isRetryableReadRequest(type, endpoint)).toBe(false);
        expect(isPublicMirrorRequest(type, endpoint, {}, {})).toBe(false);
    });

    test("only anonymous public lookups can use read mirrors", () => {
        const path = "/api/skipSegments/abcd";
        expect(isPublicMirrorRequest("GET", path, {}, { "X-SKIP-CACHE": "1", "cache-control": "no-cache" })).toBe(true);
        expect(isPublicMirrorRequest("GET", "/api/chapterNames", { channelID: "x", description: "chapter" }, {})).toBe(true);
        expect(isPublicMirrorRequest("GET", "/api/chapterNames", { nickname: "private" }, {})).toBe(false);
        expect(isPublicMirrorRequest("GET", path + "?user%49D=x", {}, {})).toBe(false);
        expect(isPublicMirrorRequest("GET", path, { publicUserID: "x" }, {})).toBe(false);
        expect(isPublicMirrorRequest("GET", path, {}, { authorization: "Bearer x" })).toBe(false);
        expect(isPublicMirrorRequest("GET", "/api/private", {}, {})).toBe(false);
    });
});
