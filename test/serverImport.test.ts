import { parseServerImportInput, validateBatchServerUrl } from "../src/config/serverImport";

describe("serverImport", () => {
    test.each(["https://user:pass@node.test", "https://node.test/x?secret=1", "https://node.test/list.json?key=1",
        "https://node.test/servers.json#token", "https://user@node.test/list.json"])("rejects non-public URLs %s", url => {
        expect(validateBatchServerUrl(url)).toBeNull();
        expect(parseServerImportInput(url)).toEqual({ urls: [], rejected: [url] });
    });

    test("validates HTTPS hosts and private/loopback HTTP mirrors while rejecting public HTTP and javascript URLs", () => {
        expect(validateBatchServerUrl("https://mirror.example.com/")).toBe("https://mirror.example.com");
        expect(validateBatchServerUrl("http://127.0.0.1:9876/")).toBe("http://127.0.0.1:9876");
        expect(validateBatchServerUrl("http://192.168.1.50:8080")).toBe("http://192.168.1.50:8080");
        expect(validateBatchServerUrl("http://localhost:9000")).toBe("http://localhost:9000");
        expect(validateBatchServerUrl("http://public.example.com")).toBeNull();
        expect(validateBatchServerUrl("javascript:alert(1)")).toBeNull();
    });

    test("parses newline lists, JSON arrays/objects, and single JSON feed URLs", () => {
        const lines = parseServerImportInput(
            "https://a.example.com/\nhttps://a.example.com\nhttp://192.168.50.10:9876, http://bad.example.com"
        );
        expect(lines.urls).toEqual(["https://a.example.com", "http://192.168.50.10:9876"]);
        expect(lines.rejected).toEqual(["http://bad.example.com"]);

        const jsonObj = parseServerImportInput(
            JSON.stringify({ nodes: [{ url: "https://node1.example.com/" }, { address: "https://node2.example.com" }] })
        );
        expect(jsonObj.urls).toEqual(["https://node1.example.com", "https://node2.example.com"]);

        const feed = parseServerImportInput("https://example.com/servers.json");
        expect(feed.fetchUrl).toBe("https://example.com/servers.json");
        expect(feed.urls).toEqual([]);
    });
});
