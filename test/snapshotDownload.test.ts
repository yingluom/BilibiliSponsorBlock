/** @jest-environment node */
import { downloadSnapshot } from "../src/requests/snapshotDownload";
import { webcrypto } from "node:crypto";

jest.mock("../src/config/snapshotRelease.json", () => ({
    date: "2026-12-12", bytes: 3, rows: 1,
    sha256: "ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad",
    origins: ["https://primary.test", "https://backup.test"],
}));

const original = globalThis.fetch;
const cryptoDescriptor = Object.getOwnPropertyDescriptor(globalThis, "crypto");
beforeAll(() => Object.defineProperty(globalThis, "crypto", { configurable: true, value: webcrypto }));
afterAll(() => {
    if (cryptoDescriptor) Object.defineProperty(globalThis, "crypto", cryptoDescriptor);
    else Reflect.deleteProperty(globalThis, "crypto");
});
afterEach(() => { globalThis.fetch = original; });

test("downloads exactly once without cookies or viewing metadata and validates the pinned digest", async () => {
    const fetcher = jest.fn().mockResolvedValue(new Response("abc"));
    globalThis.fetch = fetcher;
    const hosts: string[] = [];
    const bytes = await downloadSnapshot(new AbortController().signal, host => hosts.push(host));
    expect(new TextDecoder().decode(bytes)).toBe("abc");
    expect(hosts).toEqual(["primary.test"]);
    expect(fetcher).toHaveBeenCalledTimes(1);
    expect(fetcher).toHaveBeenCalledWith("https://primary.test/data/2026-12-12.zip", expect.objectContaining({
        credentials: "omit", referrerPolicy: "no-referrer", redirect: "error", cache: "no-store",
    }));
});

test.each(["", "ab", "abcx", "abd"])("rejects truncated, oversized or corrupted content %s and uses the second copy", async value => {
    const get = jest.fn().mockResolvedValueOnce(new Response(value)).mockResolvedValueOnce(new Response("abc"));
    globalThis.fetch = get;
    const bytes = await downloadSnapshot(new AbortController().signal, jest.fn());
    expect(new TextDecoder().decode(bytes)).toBe("abc");
    expect(get).toHaveBeenCalledTimes(2);
    expect(get.mock.calls[1][0]).toBe("https://backup.test/data/2026-12-12.zip");
});

test("fails closed if neither mirror supplied the trusted release", async () => {
    globalThis.fetch = jest.fn().mockResolvedValueOnce(new Response("abc", { status: 429 }))
        .mockResolvedValueOnce(new Response("abd"));
    await expect(downloadSnapshot(new AbortController().signal, jest.fn())).rejects.toThrow("No verified");
});

test("cancellation prevents the second request even if the first host ignores the abort", async () => {
    const controller = new AbortController();
    globalThis.fetch = jest.fn(async () => {
        controller.abort();
        return new Response("abc");
    });
    await expect(downloadSnapshot(controller.signal, jest.fn())).rejects.toThrow("No verified");
    expect(globalThis.fetch).toHaveBeenCalledTimes(1);
});
