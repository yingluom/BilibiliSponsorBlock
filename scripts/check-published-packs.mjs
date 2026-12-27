// Run manually after a site deployment. No network access during extension builds.
import assert from "node:assert/strict";
import {createHash} from "node:crypto";
import {release} from "../site/offline.mjs";

const archive = "/data/" + release.date + ".zip";
const origin = "https://example.org";
async function read(host, path, limit) {
    const response = await fetch(new URL(path, host), {
        credentials: "omit", redirect: "error", referrerPolicy: "no-referrer",
        signal: AbortSignal.timeout(30_000), headers: {Origin: origin},
    });
    assert.equal(response.status, 200, path + " HTTP status");
    assert.equal(response.headers.get("access-control-allow-origin"), "*", path + " public CORS");
    const chunks = [];
    let received = 0;
    for await (const chunk of response.body) {
        received += chunk.byteLength;
        assert.ok(received <= limit, path + " exceeds the expected size");
        chunks.push(chunk);
    }
    return Buffer.concat(chunks);
}

async function check(host) {
    const manifest = JSON.parse(await read(host, "/data/manifest.json", 8192));
    assert.equal(manifest.archive, archive);
    for (const key of Object.keys(release)) assert.deepEqual(manifest[key], release[key], "Unexpected " + key);
    // Derive the path and digest only from the pinned release, never from the live manifest.
    const body = await read(host, archive, release.bytes);
    assert.equal(body.length, release.bytes);
    assert.equal(createHash("sha256").update(body).digest("hex"), release.sha256);
    console.log(host, release.date, body.length, release.sha256, "OK");
}

const checks = await Promise.allSettled(release.origins.map(check));
for (const [index, result] of checks.entries()) {
    if (result.status === "rejected") {
        console.error(release.origins[index], result.reason.message);
        process.exitCode = 1;
    }
}
