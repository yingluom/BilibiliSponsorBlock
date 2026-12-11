import * as zlib from "node:zlib";
import { ReadableStream as NodeReadableStream, DecompressionStream as NodeDecompressionStream } from "node:stream/web";
import { ActionType, BVID, Category, CID, SponsorSourceType } from "../src/types";
import { extractCsvTextFromBytes, parseSnapshotCsv } from "../src/requests/background/offlineSnapshot";
import * as offlineSnapshotModule from "../src/requests/background/offlineSnapshot";
import { getSegmentsBackground } from "../src/requests/background/segmentRequest";

jest.mock("../src/config", () => ({
    __esModule: true,
    default: {
        ready: Promise.resolve(),
        config: {
            enableCache: true,
            muteSegments: false,
            fullVideoSegments: false,
            categorySelections: [{ name: "sponsor" }, { name: "intro" }],
        },
    },
}));
jest.mock("../src/config/categoryConfig", () => ({
    isCategoryEnabled: (c: { name: string }) => c.name === "sponsor",
}));
jest.mock("../src/requests/background-request-proxy", () => ({
    callAPI: jest.fn(),
    getReadOnlyServerAddress: async () => "https://test.invalid/community",
}));
jest.mock("../src/utils/hash", () => ({
    getVideoIDHash: async (v: string) => "hash-" + v.replace(/[^A-Za-z0-9]/g, "").slice(0, 20),
}));
jest.mock("../src/requests/background/backgroundCache", () => {
    const store = new Map<string, unknown>();
    return {
        segmentsCache: {
            get: async (key: string) => store.get(key),
            set: async (key: string, value: unknown) => { store.set(key, value); },
            delete: async (key: string) => { store.delete(key); },
            clear: async () => { store.clear(); },
        },
    };
});

function buildSingleEntryZip(fileName: string, content: Uint8Array, deflate: boolean): Uint8Array {
    const method = deflate ? 8 : 0;
    const payload = deflate ? Uint8Array.from(zlib.deflateRawSync(content)) : content;
    const nameBytes = new TextEncoder().encode(fileName);

    const local = new Uint8Array(30 + nameBytes.length);
    const localView = new DataView(local.buffer);
    localView.setUint32(0, 0x04034b50, true);
    localView.setUint16(4, 20, true);
    localView.setUint16(8, method, true);
    localView.setUint32(18, payload.byteLength, true);
    localView.setUint32(22, content.byteLength, true);
    localView.setUint16(26, nameBytes.length, true);
    local.set(nameBytes, 30);

    const cdOffset = local.length + payload.byteLength;
    const cd = new Uint8Array(46 + nameBytes.length);
    const cdView = new DataView(cd.buffer);
    cdView.setUint32(0, 0x02014b50, true);
    cdView.setUint16(4, 20, true);
    cdView.setUint16(6, 20, true);
    cdView.setUint16(10, method, true);
    cdView.setUint32(20, payload.byteLength, true);
    cdView.setUint32(24, content.byteLength, true);
    cdView.setUint16(28, nameBytes.length, true);
    cd.set(nameBytes, 46);

    const eocd = new Uint8Array(22);
    const eocdView = new DataView(eocd.buffer);
    eocdView.setUint32(0, 0x06054b50, true);
    eocdView.setUint16(8, 1, true);
    eocdView.setUint16(10, 1, true);
    eocdView.setUint32(12, cd.length, true);
    eocdView.setUint32(16, cdOffset, true);

    const combined = new Uint8Array(local.length + payload.length + cd.length + eocd.length);
    let offset = 0;
    for (const part of [local, payload, cd, eocd]) {
        combined.set(part, offset);
        offset += part.length;
    }
    return combined;
}

beforeAll(() => {
    if (typeof globalThis.ReadableStream === "undefined") {
        (globalThis as unknown as { ReadableStream: unknown }).ReadableStream = NodeReadableStream;
    }
    if (typeof globalThis.DecompressionStream === "undefined") {
        (globalThis as unknown as { DecompressionStream: unknown }).DecompressionStream = NodeDecompressionStream;
    }
});

test("parseSnapshotCsv validates header, filters bad rows, and deduplicates", () => {
    const csv = [
        "\ufeffvideoID,cid,startTime,endTime,category",
        "BV1MAe8zYEch,31872453235,10.5,25,sponsor\r",
        "BV1MAe8zYEch,31872453235,10.5,25,sponsor",
        "BV1MAe8zYEch,31872453235,30,45,intro",
        "BAD_ID,123,1,2,sponsor",
        "BV1MAe8zYEch,123,20,10,sponsor",
        "BV1MAe8zYEch,123,10,20,unknown_cat",
    ].join("\n");

    const parsed = parseSnapshotCsv(csv);
    expect(parsed.segmentCount).toBe(2);
    expect(parsed.skippedRows).toBe(3);
    expect(parsed.byVideoPart.get("BV1MAe8zYEch:31872453235")).toEqual([
        [10.5, 25, "sponsor"],
        [30, 45, "intro"],
    ]);

    expect(() => parseSnapshotCsv("wrong,header\n")).toThrow(/Invalid CSV header/);
});

test("extractCsvTextFromBytes decodes CSV, stored ZIP, deflated ZIP, and GZIP", async () => {
    const csvText = "videoID,cid,startTime,endTime,category\nBV1MAe8zYEch,31872453235,10,20,sponsor\n";
    const csvBytes = new TextEncoder().encode(csvText);

    expect(await extractCsvTextFromBytes(csvBytes)).toBe(csvText);

    const storedZip = buildSingleEntryZip("public-skip-segments-2026-11-22.csv", csvBytes, false);
    expect(await extractCsvTextFromBytes(storedZip)).toBe(csvText);

    const deflatedZip = buildSingleEntryZip("public-skip-segments-2026-11-22.csv", csvBytes, true);
    expect(await extractCsvTextFromBytes(deflatedZip)).toBe(csvText);

    const gzipped = Uint8Array.from(zlib.gzipSync(csvBytes));
    expect(await extractCsvTextFromBytes(gzipped)).toBe(csvText);
});

test("segmentRequest falls back to offline snapshot pack on 503/429 outages and filters categories", async () => {
    const lookupSpy = jest.spyOn(offlineSnapshotModule, "lookupOfflineSegments").mockResolvedValue([
        {
            category: "sponsor" as Category,
            segment: [47, 65],
            actionType: ActionType.Skip,
            cid: "31872453235" as CID,
            UUID: "offline-uuid-1" as never,
            source: SponsorSourceType.Server,
        },
        {
            category: "intro" as Category,
            segment: [0, 12],
            actionType: ActionType.Skip,
            cid: "31872453235" as CID,
            UUID: "offline-uuid-2" as never,
            source: SponsorSourceType.Server,
        },
    ]);
    global.fetch = jest.fn(async () => new Response("unavailable", { status: 503 })) as unknown as typeof fetch;

    const result = await getSegmentsBackground("BV1MAe8zYEch+31872453235" as never);
    expect(lookupSpy).toHaveBeenCalledWith("BV1MAe8zYEch" as BVID, "31872453235" as CID);
    expect(result.status).toBe(503);
    expect(result.usingCachedSegments).toBe(true);
    expect(result.segments).toHaveLength(1);
    expect(result.segments?.[0].category).toBe("sponsor");
    lookupSpy.mockRestore();
});
