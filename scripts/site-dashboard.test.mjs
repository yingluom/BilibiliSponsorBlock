import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";
import { dashboard, labels } from "../site/dashboard.mjs";
import { apiBase } from "../site/health-check.mjs";
import home from "../site/home.mjs";
import { enhanceHome } from "../site/enhance-home.mjs";

test("community trends and CSV agree for every locale, including gaps and zeroes", async t => {
    const browser = await chromium.launch({channel: "chromium"});
    t.after(() => browser.close());
    const page = await browser.newPage({viewport: {width: 320, height: 700}});
    const errors = [];
    page.on("pageerror", error => errors.push(error.message));
    const base = "https://dashboard.example/";
    const trend = Array.from({length: 14}, (_, index) => {
        const day = new Date(Date.UTC(2026, 11, 1 + index)).toISOString().slice(0, 10);
        if (index < 4) return {day, available: false};
        return {day, available: true, submissions: index, contributors: 1, skips: 0, savedMs: 0};
    });
    trend.at(-1).skips = 2;
    trend.at(-1).savedMs = 90000;
    const data = {
        today: "2026-12-14", trend, categories: {sponsor: 390064, poi_highlight: 1},
        totals: {segments: 390065, contributors: 1, skips: 2, savedMs: 90000},
    };
    let locale, invalid = false;
    await page.route("**/*", route => {
        const url = route.request().url();
        if (url.split("?")[0] === base) return route.fulfill({contentType: "text/html", body: dashboard(locale)});
        if (url === apiBase + "overview") return route.fulfill({
            headers: {"Access-Control-Allow-Origin": "*"},
            json: invalid ? {...data, categories: {intro: 2}} : data,
        });
        const asset = url.slice(base.length);
        if (url.startsWith(base) && ["theme.js", "community-stats.js", "health-check.mjs"].includes(asset)) {
            return route.fulfill({contentType: "text/javascript", path: fileURLToPath(new URL("../site/" + asset, import.meta.url))});
        }
        return route.abort();
    });
    for (locale of Object.keys(labels)) {
        invalid = false;
        await page.goto(base);
        await page.waitForSelector("#categories progress");
        assert.deepEqual(await page.locator("#daily dd").allTextContents(), ["13", "2", "1.5", "1"]);
        assert.equal(await page.locator("#totals dd").count(), 4);
        const categories = page.locator("#categories li");
        assert.match(await categories.first().textContent(), /390,064 · >99\.9%$/);
        assert.match(await categories.last().textContent(), /1 · <0\.1%$/);
        assert.equal(await categories.last().locator("progress").getAttribute("aria-valuetext"), "1 · <0.1%");
        await page.locator("details summary").click();
        for (const days of [7, 14]) {
            await page.selectOption("#range", String(days));
            for (const metric of ["submissions", "skips", "savedMs", "contributors"]) {
                await page.selectOption("#metric", metric);
                assert.equal(await page.locator("#chart li").count(), days);
                assert.equal(await page.locator("#chart progress").count(), Math.min(days, 10));
                const summary = page.locator("#trend-summary");
                const totals = {submissions: days === 7 ? 70 : 85, skips: 2, savedMs: 1.5, contributors: 1};
                const attr = metric === "contributors" ? "data-average" : "data-total";
                const label = await summary.getAttribute(attr);
                const metricName = await page.locator("#metric :checked").textContent();
                assert.equal(await summary.locator("strong").textContent(), label + " · " + metricName + " " + totals[metric]);
                assert.equal((await summary.textContent()).includes("10 / 14"), days === 14);
                assert.equal(await page.locator("#chart progress").last().getAttribute("aria-valuetext"),
                    await page.locator("#chart li").last().locator("span").last().textContent());
                assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= 320));
            }
            assert.equal(await page.locator("tbody tr").count(), days);
            const pending = page.waitForEvent("download", {timeout: 5000});
            await page.click("#export-trend");
            const download = await pending;
            assert.equal(download.suggestedFilename(), "community-" + trend.at(-days).day + "-" + data.today + ".csv");
            const rows = (await readFile(await download.path(), "utf8")).trim().split("\r\n");
            assert.equal(rows.length, days + 1);
            assert.equal(rows[0].split(",").length, 5);
            assert.ok(rows[0].includes("UTC+8"));
            if (days === 14) assert.equal(rows[1], "2026-12-01,,,,");
            assert.equal(rows.at(-2), "2026-12-13,12,1,0,0.0");
            assert.equal(rows.at(-1), "2026-12-14,13,1,2,1.5");
        }
        assert.equal(new URL(page.url()).search, "?days=14&metric=contributors");
        await page.reload();
        await page.waitForSelector("#chart progress");
        assert.equal(await page.locator("#range").inputValue(), "14");
        assert.equal(await page.locator("#metric").inputValue(), "contributors");
        assert.equal(await page.locator("#chart li").count(), 14);
        invalid = true;
        await page.click("#refresh");
        await page.waitForFunction(() => {
            const hint = document.querySelector('[role="status"]');
            return hint.textContent.includes(hint.dataset.error);
        });
        assert.equal(await page.locator("#categories progress").count(), 2);
        assert.equal(await page.locator("#chart li").count(), 14);
        assert.ok(await page.locator(".stats-head [data-error-shown]").isVisible());
    }
    invalid = false;
    await page.goto(base + "?days=35&metric=invalid");
    await page.waitForSelector("#chart progress");
    assert.equal(await page.locator("#range").inputValue(), "7");
    assert.equal(await page.locator("#metric").inputValue(), "submissions");
    for (const [segments, sponsor, intro, expectation] of [
        [1000, 999, 1, ["999 · 99.9%", "1 · 0.1%"]],
        [1000, 1000, 0, ["1,000 · 100%", "0 · 0%"]],
        [0, 0, 0, ["0", "0"]],
    ]) {
        data.totals.segments = segments;
        data.categories = { sponsor, intro };
        await page.goto(base);
        await page.waitForSelector("#categories progress");
        assert.deepEqual(await page.locator("#categories progress").evaluateAll(bars =>
            bars.map(bar => bar.getAttribute("aria-valuetext"))), expectation);
    }
    assert.deepEqual(errors, []);
});

test("homepage retries failures and daily figures roll over at Beijing midnight without polling", async t => {
    const browser = await chromium.launch({channel: "chromium"});
    t.after(() => browser.close());
    const page = await browser.newPage({viewport: {width: 320, height: 700}, timezoneId: "America/Chicago"});
    page.setDefaultTimeout(5000);
    const base = "https://site.example/";
    const midnight = Date.UTC(2026, 11, 14, 16);
    const errors = [];
    page.on("pageerror", error => errors.push(error.message));
    let locale, requests = 0, unavailable, day;
    await page.route("**/*", async route => {
        const url = route.request().url();
        if (url === base) {
            const source = await home.fetch(new Request(base + locale)).text();
            return route.fulfill({contentType: "text/html", body: enhanceHome(source,locale,"c",labels[locale][0])});
        }
        if (url.startsWith(base + "c/")) return route.fulfill({contentType: "text/html", body: dashboard(locale)});
        if (url === apiBase + "overview") {
            requests++;
            const trend = Array.from({length: 14}, (_, i) => ({
                day: new Date(Date.UTC(2026, 11, day - 13 + i)).toISOString().slice(0, 10),
                available: true, submissions: 1, skips: i, savedMs: 1000, contributors: 1
            }));
            return route.fulfill({status: unavailable ? 503 : 200, headers: {"Access-Control-Allow-Origin": "*"},
                json: {today: trend.at(-1).day, trend, categories: {sponsor: 20},
                    totals: {segments: 20, contributors: 1, skips: 91, savedMs: 14000}}});
        }
        const asset = url.slice(base.length);
        if (url.startsWith(base) && ["theme.js", "community-stats.js", "health-check.mjs", "home-controls.js"].includes(asset)) {
            return route.fulfill({contentType: "text/javascript", path: fileURLToPath(new URL("../site/" + asset, import.meta.url))});
        }
        return route.abort();
    });
    await page.clock.install({time: midnight - 60000});
    for (locale of Object.keys(labels)) {
        await page.clock.setSystemTime(midnight - 60000);
        day = 14;
        unavailable = true;
        await page.goto(base);
        await page.waitForSelector("#retry-totals");
        assert.equal(await page.locator("#overview").getAttribute("aria-label"), labels[locale][0]);
        unavailable = false;
        await page.click("#retry-totals");
        await page.waitForSelector("#retry-totals", {state: "hidden"});
        assert.equal(await page.locator("#overview dd").first().textContent(), "20");
        await page.goto(base + "c/?days=14&metric=skips");
        await page.waitForSelector("#chart progress");
        const daily = await page.locator("#daily dt").allTextContents();
        assert.equal(await page.locator("#data-day").isVisible(), false);
        const before = requests;
        await page.clock.fastForward(61000);
        assert.equal(await page.locator("#data-day").textContent(), "2026-12-14");
        assert.ok(await page.locator("#data-day").isVisible());
        assert.notDeepEqual(await page.locator("#daily dt").allTextContents(), daily);
        assert.equal(requests, before);
        unavailable = true;
        await page.click("#refresh");
        await page.waitForSelector("#refresh:enabled");
        assert.match(await page.locator(".stats-head [role=status]").textContent(), /2026-12-14 23:59/);
        assert.ok(await page.locator("#export-trend").isEnabled());
        assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= 320));
        unavailable = false;
        day = 15;
        await page.click("#refresh");
        await page.waitForSelector("#refresh:enabled");
        assert.equal(await page.locator("#data-day").isVisible(), false);
        assert.deepEqual(await page.locator("#daily dt").allTextContents(), daily);
        assert.equal(await page.locator("#chart li").count(), 14);
        assert.equal(await page.locator("#metric").inputValue(), "skips");
    }
    assert.deepEqual(errors, []);
});
