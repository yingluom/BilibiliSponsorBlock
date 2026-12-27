/** @jest-environment jsdom */
import { measureNode, setupNodeComparison } from "../src/options/nodeComparison";
import { getEffectiveServers } from "../src/config/serverPreferences";

jest.mock("../src/config/serverPreferences", () => ({
    getEffectiveServers: jest.fn(() => ({
        primary: "https://primary.test/community",
        mirrors: ["https://mirror.test/legacy"],
    })),
}));

jest.mock("../src/utils/uiLocale", () => ({
    uiMessage: (key: string, subs?: string | string[]) => {
        if (key === "nodeTiming" && Array.isArray(subs)) return `Ready ${subs[0]} · Lookup ${subs[1]}`;
        return key;
    },
}));

function mockResponse(body: string, status = 200): Response {
    const encoded = new TextEncoder().encode(body);
    let read = false;
    return {
        ok: status >= 200 && status < 300,
        status,
        headers: { get: () => null } as unknown as Headers,
        body: {
            getReader: () => ({
                read: async () => {
                    if (read) return { done: true, value: undefined };
                    read = true;
                    return { done: false, value: encoded };
                },
                cancel: async () => undefined,
            }),
            cancel: async () => undefined,
        } as unknown as ReadableStream<Uint8Array>,
    } as Response;
}

describe("nodeComparison", () => {
    const originalFetch = globalThis.fetch;
    const originalTimeout = AbortSignal.timeout;

    beforeAll(() => {
        if (!AbortSignal.timeout) {
            AbortSignal.timeout = () => new AbortController().signal;
        }
    });

    afterAll(() => {
        AbortSignal.timeout = originalTimeout;
    });

    afterEach(() => {
        globalThis.fetch = originalFetch;
        document.body.replaceChildren();
        jest.clearAllMocks();
    });

    test("measureNode validates community, legacy, invalid URL, and HTML error responses", async () => {
        await expect(measureNode("ftp://bad.test/community")).rejects.toThrow("Invalid node address");

        globalThis.fetch = jest.fn(async (input: RequestInfo | URL) => {
            const url = String(input);
            if (url === "https://node.test/community/api/ready") {
                return mockResponse(JSON.stringify({ ready: true }), 200);
            }
            if (url === "https://node.test/community/api/segments?bv=BV111421b7mp&cid=1616064807") {
                return mockResponse("[]", 200);
            }
            if (url === "https://legacy.test/api/ready") {
                return mockResponse("OK", 200);
            }
            return mockResponse("<html>error</html>", 200);
        }) as unknown as typeof fetch;

        const communityResult = await measureNode("https://node.test/community/");
        expect(communityResult.readiness).toEqual(expect.any(Number));
        expect(communityResult.lookup).toEqual(expect.any(Number));
        expect(communityResult.issue).toBe("nodeSampleEmpty");

        const legacyResult = await measureNode("https://legacy.test");
        expect(legacyResult.readiness).toEqual(expect.any(Number));
        expect(legacyResult.lookup).toBeNull();
    });

    test.each([
        ["[]", 200, "nodeSampleEmpty"],
        ['[{"videoID":"BV111421b7mp","cid":"123","startTime":1,"endTime":4}]', 200, "nodeSampleInvalid"],
        ['[{"videoID":"BV111421b7mp","startTime":2,"endTime":1}]', 200, "nodeSampleInvalid"],
        ['[{"videoID":"BV1111111111","startTime":1,"endTime":4}]', 200, "nodeSampleInvalid"],
        ['[{"videoID":"BV111421b7mp","startTime":1,"endTime":4}]', 200, undefined],
        ["busy", 429, "nodeLimited"],
    ] as const)("checks the actual sample %s", async (body, status, issue) => {
        globalThis.fetch = jest.fn(async (input: RequestInfo | URL) => String(input).endsWith("/ready")
            ? mockResponse('{"ready":true,"readOnly":true}') : mockResponse(body, status)) as typeof fetch;
        const result = await measureNode("https://test.example/readonly");
        expect(result.readOnly).toBe(true);
        expect(result.issue).toBe(issue);
    });

    test("setupNodeComparison safely ignores null elements and sorts nodes with Use as primary", async () => {
        expect(() => setupNodeComparison(null, null)).not.toThrow();

        document.body.innerHTML = `<button id="compareServerNodes"></button><ol id="nodeTimingResults"></ol>`;
        const button = document.getElementById("compareServerNodes") as HTMLButtonElement;
        const output = document.getElementById("nodeTimingResults") as HTMLOListElement;
        const onSelectPrimary = jest.fn().mockResolvedValue(true);

        let nowCounter = 0;
        const nowSpy = jest.spyOn(performance, "now").mockImplementation(() => {
            nowCounter += 5;
            return nowCounter;
        });

        globalThis.fetch = jest.fn(async (input: RequestInfo | URL) => {
            const url = String(input);
            if (url.startsWith("https://mirror.test/legacy")) {
                return mockResponse(url.endsWith("/ready") ? "OK" : JSON.stringify([{
                    videoID: "BV111421b7mp", segments: [{ segment: [4, 8] }],
                }]), 200);
            }
            return mockResponse("offline", 503);
        }) as unknown as typeof fetch;

        setupNodeComparison(button, output, onSelectPrimary);
        button.click();
        await new Promise((resolve) => setTimeout(resolve, 20));

        const items = output.querySelectorAll("li");
        expect(items).toHaveLength(2);
        expect(items[0].dataset.fastest).toBe("true");
        expect(items[0].textContent).toContain("https://mirror.test/legacy");
        expect(items[0].textContent).toContain("nodeFastest");
        expect(items[1].textContent).toContain("https://primary.test/community");
        expect(items[1].textContent).toContain("nodeUnverified");
        expect(items[1].textContent).toContain("HTTP 503");

        const applyBtn = items[0].querySelector(".node-apply-primary") as HTMLButtonElement;
        expect(applyBtn).not.toBeNull();
        expect(items[1].querySelector(".node-apply-primary")).toBeNull();
        applyBtn.click();
        await new Promise((resolve) => setTimeout(resolve, 10));
        expect(onSelectPrimary).toHaveBeenCalledWith("https://mirror.test/legacy");
        expect(applyBtn.hidden).toBe(true);
        expect(getEffectiveServers).toHaveBeenCalled();

        nowSpy.mockRestore();
    });
});
