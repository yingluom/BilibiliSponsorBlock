import assert from "node:assert/strict";
import test from "node:test";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";
import { statusPage } from "../site/status.mjs";
import { apiBase } from "../site/health-check.mjs";

test("status shows failed and missing slots separately, retains a valid history and recovers", async t => {
    const browser = await chromium.launch({channel: "chromium"});
    t.after(() => browser.close());
    const page = await browser.newPage({viewport: {width: 320, height: 720}});
    const errors = [];
    page.on("pageerror", error => errors.push(error.message));
    const base = "https://status.example/";
    const start = Date.UTC(2026, 11, 14, 12, 35, 44);
    await page.clock.setFixedTime(start + 32 * 60_000);
    const checks = Array.from({length: 48}, (_, index) => {
        const scheduledAt = start - index * 30 * 60_000;
        return {scheduledAt, checkedAt: scheduledAt + 1000, ready: true, segments: true, overview: true};
    });
    const trend = Array.from({length: 14}, (_, i) => ({
        day: new Date(Date.UTC(2026, 11, i + 1)).toISOString().slice(0, 10),
        available: true, submissions: 0, skips: 0, savedMs: 0, contributors: 0,
    }));
    const overview = {
        today: "2026-12-14", trend, categories: {sponsor: 1},
        totals: {segments: 1, contributors: 1, skips: 0, savedMs: 0},
    };
    const withGap = checks.filter((_, i) => i !== 4).map((check, i) => i === 1 ? {...check, ready: false} : check);
    let locale, current, fallbackRequests = 0;
    await page.route("**/*", route => {
        const url = route.request().url();
        const reply = (json, status = 200) => route.fulfill({headers: {"Access-Control-Allow-Origin": "*"}, json, status});
        if (url === base) return route.fulfill({contentType: "text/html", body: statusPage(locale)});
        if (url === apiBase + "ready") return reply({ready: true, readOnly: !current});
        if (url.startsWith(apiBase + "segments?")) return reply([{videoID: "BV111421b7mp", startTime: 1, endTime: 5}]);
        if (url === apiBase + "overview") return reply(current ? overview : {});
        if (url === apiBase + "healthHistory") return reply({checks: current}, current ? 200 : 503);
        if (url.startsWith("https://api.github.com/")) {
            fallbackRequests++;
            return reply({workflow_runs: [{id: 123, created_at: new Date(start).toISOString(),
                status: "completed", conclusion: "success"}]});
        }
        const asset = url.slice(base.length);
        if (url.startsWith(base) && ["theme.js", "service-status.js", "health-check.mjs"].includes(asset)) {
            return route.fulfill({contentType: "text/javascript", path: fileURLToPath(new URL("../site/" + asset, import.meta.url))});
        }
        return route.abort();
    });
    for (locale of ["zh-CN", "zh-TW", "en", "ja"]) {
        current = withGap;
        await page.goto(base);
        await page.waitForSelector("#check-strip span");
        assert.equal(await page.locator('#check-strip [data-ok="true"]').count(), 46);
        assert.equal(await page.locator('#check-strip [data-ok="false"]').count(), 1);
        assert.equal(await page.locator("#check-strip span:not([data-ok])").count(), 1);
        assert.match(await page.locator("#window-result").textContent(), /^46 \/ 48/);
        await page.click("#self-checks summary");
        const rows = page.locator("#self-checks tbody tr:visible");
        assert.equal(await rows.count(), 48);
        await page.check("#issues-only");
        assert.equal(await rows.count(), 2);
        assert.ok(await page.locator("[data-missing] td[colspan]").isVisible());
        assert.ok(await page.locator("tr[data-failed]").isVisible());
        assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= 320));
        for (current of [null, [checks[0], checks[0]]]) {
            await page.click("#refresh");
            await page.waitForSelector("#refresh:enabled");
            const box = page.locator("#scheduled");
            assert.ok((await box.textContent()).includes(await box.getAttribute("data-previous")));
            assert.equal(await rows.count(), 2);
            if (!current) {
                assert.equal(await page.locator("#overview").getAttribute("data-ok"), "false");
                assert.equal(await page.locator("#ready").getAttribute("data-ok"), "false");
                assert.equal(await page.locator("#ready").getAttribute("data-reason"), "readOnly");
                assert.match(await page.locator("#ready").textContent(), /^(只读|唯讀|Read-only|読み取り専用) · /);
            }
        }
        current = checks;
        await page.click("#refresh");
        await page.waitForSelector("#refresh:enabled");
        assert.match(await page.locator("#window-result").textContent(), /^48 \/ 48/);
        assert.equal(await page.locator("#scheduled[data-warning]").count(), 0);
        assert.equal(await rows.count(), 48);
        assert.equal(await page.locator("#issues-only").isVisible(), false);
    }
    assert.equal(fallbackRequests, 0);
    current = null;
    await page.goto(base);
    await page.waitForSelector("#scheduled a");
    assert.equal(fallbackRequests, 1);
    assert.equal(await page.locator("#check-window").isVisible(), false);
    assert.equal(await page.locator("#self-checks").isVisible(), false);
    assert.deepEqual(errors, []);
});
