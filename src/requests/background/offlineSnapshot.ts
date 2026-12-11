import { ActionType, BVID, Category, CID, SegmentUUID, SponsorSourceType, SponsorTime } from "../../types";

const DB_NAME = "bsb_offline_snapshot";
const DB_VERSION = 1;
const STORE_VIDEOS = "videos";
const STORE_META = "meta";
const META_KEY = "snapshot";
const MAX_DECOMPRESSED_BYTES = 128 * 1024 * 1024;
const ALLOWED_CATEGORIES = new Set<string>([
    "sponsor",
    "selfpromo",
    "interaction",
    "intro",
    "outro",
    "preview",
    "padding",
    "filler",
    "music_offtopic",
]);

export interface OfflineSnapshotMeta {
    id: string;
    sourceName: string;
    importedAt: number;
    segmentCount: number;
    videoCount: number;
}

type CompactSegment = [number, number, string];

interface OfflineVideoRecord {
    k: string;
    s: CompactSegment[];
}

export interface ParsedSnapshotData {
    byVideoPart: Map<string, CompactSegment[]>;
    segmentCount: number;
    skippedRows: number;
}

function deterministicUuid(bvId: string, cid: string, start: number, end: number, category: string): SegmentUUID {
    const json = JSON.stringify([bvId, cid, start, end, category, "skip"]);
    const utf8 = new TextEncoder().encode(json);
    let binary = "";
    for (let i = 0; i < utf8.length; i++) {
        binary += String.fromCharCode(utf8[i]);
    }
    return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "") as SegmentUUID;
}

async function decompressStreamBytes(payload: Uint8Array, format: "gzip" | "deflate-raw"): Promise<Uint8Array> {
    if (typeof DecompressionStream !== "function" || typeof ReadableStream !== "function") {
        throw new Error("DecompressionStream is unavailable in this runtime");
    }
    const source = new ReadableStream<Uint8Array>({
        start(controller) {
            controller.enqueue(payload);
            controller.close();
        },
    });
    const reader = source.pipeThrough(new DecompressionStream(format) as unknown as TransformStream<Uint8Array, Uint8Array>).getReader();
    const chunks: Uint8Array[] = [];
    let total = 0;
    let chunk = await reader.read();
    while (!chunk.done) {
        const value = chunk.value;
        total += value.byteLength;
        if (total > MAX_DECOMPRESSED_BYTES) {
            await reader.cancel();
            throw new Error("Archive entry exceeds maximum size");
        }
        chunks.push(value);
        chunk = await reader.read();
    }
    const merged = new Uint8Array(total);
    let offset = 0;
    for (const chunk of chunks) {
        merged.set(chunk, offset);
        offset += chunk.byteLength;
    }
    return merged;
}

function findZipEocd(view: DataView, length: number): number {
    const minOffset = Math.max(0, length - 65557);
    for (let offset = length - 22; offset >= minOffset; offset--) {
        if (view.getUint32(offset, true) === 0x06054b50) {
            return offset;
        }
    }
    throw new Error("Invalid ZIP archive (missing central directory)");
}

async function extractFirstCsvFromZip(bytes: Uint8Array): Promise<string> {
    if (bytes.byteLength < 22) {
        throw new Error("Invalid ZIP archive");
    }
    const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
    const eocdOffset = findZipEocd(view, bytes.byteLength);
    const entryCount = view.getUint16(eocdOffset + 10, true);
    let cdOffset = view.getUint32(eocdOffset + 16, true);
    const decoder = new TextDecoder("utf-8", { fatal: false });

    for (let i = 0; i < entryCount; i++) {
        if (cdOffset + 46 > bytes.byteLength || view.getUint32(cdOffset, true) !== 0x02014b50) {
            throw new Error("Corrupt ZIP central directory entry");
        }
        const compressionMethod = view.getUint16(cdOffset + 10, true);
        const compressedSize = view.getUint32(cdOffset + 20, true);
        const uncompressedSize = view.getUint32(cdOffset + 24, true);
        const fileNameLen = view.getUint16(cdOffset + 28, true);
        const extraLen = view.getUint16(cdOffset + 30, true);
        const commentLen = view.getUint16(cdOffset + 32, true);
        const localHeaderOffset = view.getUint32(cdOffset + 42, true);
        const nameBytes = bytes.subarray(cdOffset + 46, cdOffset + 46 + fileNameLen);
        const fileName = decoder.decode(nameBytes);
        cdOffset += 46 + fileNameLen + extraLen + commentLen;

        if (!fileName.toLowerCase().endsWith(".csv") || fileName.includes("..")) {
            continue;
        }
        if (uncompressedSize > MAX_DECOMPRESSED_BYTES || compressedSize > MAX_DECOMPRESSED_BYTES) {
            throw new Error("CSV archive entry exceeds size limit");
        }
        if (localHeaderOffset + 30 > bytes.byteLength || view.getUint32(localHeaderOffset, true) !== 0x04034b50) {
            throw new Error("Corrupt ZIP local file header");
        }
        const localNameLen = view.getUint16(localHeaderOffset + 26, true);
        const localExtraLen = view.getUint16(localHeaderOffset + 28, true);
        const dataStart = localHeaderOffset + 30 + localNameLen + localExtraLen;
        const dataEnd = dataStart + compressedSize;
        if (dataEnd > bytes.byteLength) {
            throw new Error("Truncated ZIP archive entry");
        }
        const compressedPayload = bytes.subarray(dataStart, dataEnd);
        let rawBytes: Uint8Array;
        if (compressionMethod === 0) {
            rawBytes = compressedPayload;
        } else if (compressionMethod === 8) {
            rawBytes = await decompressStreamBytes(compressedPayload, "deflate-raw");
        } else {
            throw new Error(`Unsupported ZIP compression method: ${compressionMethod}`);
        }
        return new TextDecoder("utf-8", { fatal: false }).decode(rawBytes);
    }

    throw new Error("No CSV file found inside ZIP archive");
}

export async function extractCsvTextFromBytes(bytes: Uint8Array): Promise<string> {
    if (bytes.byteLength >= 4 && bytes[0] === 0x50 && bytes[1] === 0x4b && bytes[2] === 0x03 && bytes[3] === 0x04) {
        return extractFirstCsvFromZip(bytes);
    }
    if (bytes.byteLength >= 2 && bytes[0] === 0x1f && bytes[1] === 0x8b) {
        const plain = await decompressStreamBytes(bytes, "gzip");
        return new TextDecoder("utf-8", { fatal: false }).decode(plain);
    }
    return new TextDecoder("utf-8", { fatal: false }).decode(bytes);
}

export function parseSnapshotCsv(csvText: string): ParsedSnapshotData {
    const cleanText = csvText.charCodeAt(0) === 0xfeff ? csvText.slice(1) : csvText;
    const lines = cleanText.split(/\r?\n/);
    let headerIndex = 0;
    while (headerIndex < lines.length && lines[headerIndex].trim() === "") {
        headerIndex++;
    }
    if (headerIndex >= lines.length || lines[headerIndex].trim() !== "videoID,cid,startTime,endTime,category") {
        throw new Error("Invalid CSV header: expected videoID,cid,startTime,endTime,category");
    }

    const byVideoPart = new Map<string, CompactSegment[]>();
    const seenPerVideo = new Map<string, Set<string>>();
    let segmentCount = 0;
    let skippedRows = 0;

    for (let i = headerIndex + 1; i < lines.length; i++) {
        const line = lines[i].trim();
        if (!line) continue;
        const parts = line.split(",");
        if (parts.length !== 5) {
            skippedRows++;
            continue;
        }
        const [videoID, cid, rawStart, rawEnd, category] = parts;
        const startTime = Number(rawStart);
        const endTime = Number(rawEnd);
        if (
            !/^BV[A-Za-z0-9]{10}$/.test(videoID) ||
            !/^[1-9][0-9]{0,19}$/.test(cid) ||
            !Number.isFinite(startTime) ||
            !Number.isFinite(endTime) ||
            startTime < 0 ||
            endTime <= startTime ||
            endTime > 86400 ||
            !ALLOWED_CATEGORIES.has(category)
        ) {
            skippedRows++;
            continue;
        }
        const key = `${videoID}:${cid}`;
        const dedupeKey = `${startTime},${endTime},${category}`;
        let dedupeSet = seenPerVideo.get(key);
        if (!dedupeSet) {
            dedupeSet = new Set<string>();
            seenPerVideo.set(key, dedupeSet);
        }
        if (dedupeSet.has(dedupeKey)) continue;
        dedupeSet.add(dedupeKey);

        let list = byVideoPart.get(key);
        if (!list) {
            list = [];
            byVideoPart.set(key, list);
        }
        list.push([startTime, endTime, category]);
        segmentCount++;
    }

    return { byVideoPart, segmentCount, skippedRows };
}

function openSnapshotDb(): Promise<IDBDatabase> {
    return new Promise((resolve, reject) => {
        if (typeof indexedDB === "undefined") {
            reject(new Error("IndexedDB unavailable"));
            return;
        }
        const request = indexedDB.open(DB_NAME, DB_VERSION);
        request.onupgradeneeded = () => {
            const db = request.result;
            if (!db.objectStoreNames.contains(STORE_VIDEOS)) {
                db.createObjectStore(STORE_VIDEOS, { keyPath: "k" });
            }
            if (!db.objectStoreNames.contains(STORE_META)) {
                db.createObjectStore(STORE_META, { keyPath: "id" });
            }
        };
        request.onsuccess = () => resolve(request.result);
        request.onerror = () => reject(request.error ?? new Error("Failed to open IndexedDB"));
    });
}

function txDone(tx: IDBTransaction): Promise<void> {
    return new Promise((resolve, reject) => {
        tx.oncomplete = () => resolve();
        tx.onabort = () => reject(tx.error ?? new Error("IndexedDB transaction aborted"));
        tx.onerror = () => reject(tx.error ?? new Error("IndexedDB transaction failed"));
    });
}

export async function getOfflineSnapshotMeta(): Promise<OfflineSnapshotMeta | null> {
    if (typeof indexedDB === "undefined") return null;
    try {
        const db = await openSnapshotDb();
        try {
            const tx = db.transaction(STORE_META, "readonly");
            const store = tx.objectStore(STORE_META);
            const result = await new Promise<OfflineSnapshotMeta | undefined>((resolve, reject) => {
                const req = store.get(META_KEY);
                req.onsuccess = () => resolve(req.result as OfflineSnapshotMeta | undefined);
                req.onerror = () => reject(req.error);
            });
            await txDone(tx);
            return result ?? null;
        } finally {
            db.close();
        }
    } catch {
        return null;
    }
}

export async function clearOfflineSnapshot(): Promise<void> {
    if (typeof indexedDB === "undefined") return;
    const db = await openSnapshotDb();
    try {
        const tx = db.transaction([STORE_VIDEOS, STORE_META], "readwrite");
        tx.objectStore(STORE_VIDEOS).clear();
        tx.objectStore(STORE_META).clear();
        await txDone(tx);
    } finally {
        db.close();
    }
}

export async function importOfflineSnapshotBytes(
    bytes: Uint8Array,
    sourceName: string,
    onProgress?: (writtenVideos: number, totalVideos: number) => void
): Promise<OfflineSnapshotMeta> {
    const csvText = await extractCsvTextFromBytes(bytes);
    const parsed = parseSnapshotCsv(csvText);
    const db = await openSnapshotDb();
    try {
        const clearTx = db.transaction([STORE_VIDEOS, STORE_META], "readwrite");
        clearTx.objectStore(STORE_VIDEOS).clear();
        clearTx.objectStore(STORE_META).clear();
        await txDone(clearTx);

        const entries = Array.from(parsed.byVideoPart.entries());
        const chunkSize = 4000;
        for (let offset = 0; offset < entries.length; offset += chunkSize) {
            const chunk = entries.slice(offset, offset + chunkSize);
            const tx = db.transaction(STORE_VIDEOS, "readwrite");
            const store = tx.objectStore(STORE_VIDEOS);
            for (const [k, s] of chunk) {
                store.put({ k, s } satisfies OfflineVideoRecord);
            }
            await txDone(tx);
            onProgress?.(Math.min(offset + chunk.length, entries.length), entries.length);
        }

        const meta: OfflineSnapshotMeta = {
            id: META_KEY,
            sourceName,
            importedAt: Date.now(),
            segmentCount: parsed.segmentCount,
            videoCount: entries.length,
        };
        const metaTx = db.transaction(STORE_META, "readwrite");
        metaTx.objectStore(STORE_META).put(meta);
        await txDone(metaTx);
        return meta;
    } finally {
        db.close();
    }
}

export async function exportOfflineSnapshotCsv(): Promise<{ csv: string; meta: OfflineSnapshotMeta } | null> {
    if (typeof indexedDB === "undefined") return null;
    const db = await openSnapshotDb();
    try {
        const meta = await getOfflineSnapshotMeta();
        if (!meta || meta.segmentCount === 0) return null;

        const lines: string[] = ["videoID,cid,startTime,endTime,category"];
        const tx = db.transaction(STORE_VIDEOS, "readonly");
        const store = tx.objectStore(STORE_VIDEOS);
        await new Promise<void>((resolve, reject) => {
            const req = store.openCursor();
            req.onsuccess = () => {
                const cursor = req.result;
                if (!cursor) {
                    resolve();
                    return;
                }
                const record = cursor.value as OfflineVideoRecord;
                const sep = record.k.indexOf(":");
                const bv = record.k.slice(0, sep);
                const cid = record.k.slice(sep + 1);
                for (const [startTime, endTime, category] of record.s) {
                    lines.push(`${bv},${cid},${startTime},${endTime},${category}`);
                }
                cursor.continue();
            };
            req.onerror = () => reject(req.error);
        });
        await txDone(tx);
        return { csv: `${lines.join("\n")}\n`, meta };
    } finally {
        db.close();
    }
}

export async function lookupOfflineSegments(bvId: BVID, cid: CID): Promise<SponsorTime[]> {
    if (typeof indexedDB === "undefined") return [];
    try {
        const db = await openSnapshotDb();
        try {
            const tx = db.transaction(STORE_VIDEOS, "readonly");
            const store = tx.objectStore(STORE_VIDEOS);
            const record = await new Promise<OfflineVideoRecord | undefined>((resolve, reject) => {
                const req = store.get(`${bvId}:${cid}`);
                req.onsuccess = () => resolve(req.result as OfflineVideoRecord | undefined);
                req.onerror = () => reject(req.error);
            });
            await txDone(tx);
            if (!record?.s?.length) return [];
            return record.s.map(([startTime, endTime, category]) => ({
                category: category as Category,
                segment: [startTime, endTime],
                actionType: ActionType.Skip,
                cid,
                UUID: deterministicUuid(bvId, cid, startTime, endTime, category),
                source: SponsorSourceType.Server,
            }));
        } finally {
            db.close();
        }
    } catch {
        return [];
    }
}
