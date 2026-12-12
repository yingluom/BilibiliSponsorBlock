import { test } from "node:test";
import assert from "node:assert/strict";
import { DatabaseSync } from "node:sqlite";
import { readFileSync } from "node:fs";
import worker from "./worker.mjs";

test("refresh replaces only the matching binding and preserves usable data on failure", async (t) => {
    const sql = new DatabaseSync(":memory:");
    t.after(() => sql.close());
    for (const file of ["community.sql", "page-port.sql"]) sql.exec(readFileSync(new URL(file, import.meta.url), "utf8"));
    const db = { prepare: (query) => ({ bind: (...args) => ({
        first: () => sql.prepare(query).get(...args),
        run: () => ({ meta: sql.prepare(query).run(...args) }),
    }) }) };
    const bvID = "BV1JfLg6qEtf", cid = "123456", source = "dQw4w9WgXcQ", UUID = crypto.randomUUID();
    sql.prepare("INSERT INTO page_ports VALUES(?,?,?,?,?,?,?,?)").run(bvID, cid, source, UUID, "actor", "abcd", 100, "[[10,20,100]]");
    const read = () => sql.prepare("SELECT spans FROM page_ports WHERE uuid=?").get(UUID).spans;
    const body = { token: crypto.randomUUID(), bvID, cid, UUID, biliDuration: 100, pageSource: source };
    const refresh = (extra = {}) => worker.fetch(new Request("https://example.test/community/api/updatePortedSegments", {
        method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ ...body, ...extra }),
    }), { SEGMENTS: db, COMMUNITY_ENABLED: "true" });
    let upstream = Response.json([{ category: "sponsor", actionType: "skip", segment: [30, 40], videoDuration: 100 }]);
    const fetch = t.mock.method(globalThis, "fetch", () => upstream.clone());
    assert.equal((await refresh({ cid: "654321" })).status, 404);
    assert.equal((await refresh({ biliDuration: 3 })).status, 422);
    assert.equal((await refresh({ pageSource: "aaaaaaaaaaa" })).status, 422);
    assert.equal(fetch.mock.callCount(), 0);
    assert.equal((await refresh()).status, 200);
    assert.equal(read(), "[[30,40,100]]");
    upstream = new Response(null, { status: 503 });
    assert.equal((await refresh()).status, 503);
    assert.equal(read(), "[[30,40,100]]");
});

test("personal contributionStats returns published nickname when present", async (t) => {
    const sql = new DatabaseSync(":memory:");
    t.after(() => sql.close());
    for (const file of ["community.sql", "stats.sql", "nicknames.sql"]) sql.exec(readFileSync(new URL(file, import.meta.url), "utf8"));
    const db = {
        prepare: (query) => {
            const wrap = (...args) => ({
                first: async () => sql.prepare(query).get(...args),
                all: async () => ({ results: sql.prepare(query).all(...args) }),
                run: async () => ({ meta: sql.prepare(query).run(...args) }),
            });
            return { ...wrap(), bind: (...args) => wrap(...args) };
        },
    };
    const token = crypto.randomUUID();
    const res = (path, body) => worker.fetch(new Request("https://example.test/community" + path, {
        method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body),
    }), { SEGMENTS: db, COMMUNITY_ENABLED: "true" });

    const before = await (await res("/api/contributionStats", { token, year: 2026 })).json();
    assert.match(before.userName, /^贡献者 [a-f0-9]{8}$/);

    assert.equal((await res("/api/publicNickname", { token, operation: "publish", nickname: "测试昵称" })).status, 200);
    const after = await (await res("/api/contributionStats", { token, year: 2026 })).json();
    assert.equal(after.userName, "测试昵称");
});

test("leaderboard endpoints cache reads and purge on nickname or submission writes", async (t) => {
    const sql = new DatabaseSync(":memory:");
    t.after(() => sql.close());
    for (const file of ["schema.sql", "community.sql", "port.sql", "page-port.sql", "stats.sql", "nicknames.sql"]) {
        sql.exec(readFileSync(new URL(file, import.meta.url), "utf8"));
    }
    const db = {
        prepare: (query) => {
            const wrap = (...args) => ({
                first: async () => sql.prepare(query).get(...args),
                all: async () => ({ results: sql.prepare(query).all(...args) }),
                run: async () => ({ meta: sql.prepare(query).run(...args) }),
            });
            return { ...wrap(), bind: (...args) => wrap(...args) };
        },
        batch: async (stmts) => {
            const out = [];
            for (const stmt of stmts) out.push(await stmt.run());
            return out;
        },
    };
    const store = new Map();
    const origCaches = globalThis.caches;
    globalThis.caches = {
        default: {
            match: async (req) => store.get(req.url)?.clone(),
            put: async (req, res) => { store.set(req.url, res.clone()); },
            delete: async (req) => store.delete(req.url),
        },
    };
    t.after(() => { globalThis.caches = origCaches; });

    const token = crypto.randomUUID();
    const call = (path, init = {}) => worker.fetch(
        new Request("https://example.test" + path, init),
        { SEGMENTS: db, COMMUNITY_ENABLED: "true" }
    );

    const firstStats = await call("/community/api/communityStats");
    assert.equal(firstStats.status, 200);
    assert.equal(firstStats.headers.get("cache-control"), "public, max-age=60");
    assert.equal((await firstStats.json()).totals.contributors, 0);
    assert.equal(store.has("https://example.test/community/api/communityStats"), true);

    const firstPage = await call("/stats?sort=submissions");
    assert.equal(firstPage.status, 200);
    assert.equal(store.has("https://example.test/stats?sort=submissions"), true);

    const sub = await call("/community/api/skipSegments", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
            token,
            videoID: "BV1MAe8zYEch",
            cid: "31872453235",
            videoDuration: 120,
            segments: [{ segment: [10, 20], category: "sponsor", actionType: "skip" }],
        }),
    });
    assert.equal(sub.status, 200);
    assert.equal(store.has("https://example.test/community/api/communityStats"), false);
    assert.equal(store.has("https://example.test/stats?sort=submissions"), false);

    const refreshed = await call("/community/api/communityStats");
    assert.equal((await refreshed.json()).totals.contributors, 1);
});
