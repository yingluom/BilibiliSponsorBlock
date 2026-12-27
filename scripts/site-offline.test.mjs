import assert from "node:assert/strict";
import test from "node:test";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";
import { offlinePage, offlineTitle, release } from "../site/offline.mjs";

const roots = {"zh-CN": "/", "zh-TW": "/zh-TW/", en: "/en/", ja: "/ja/"};
const archive = "/data/" + release.date + ".zip";
const source = "https://github.com/yingluom/BilibiliSponsorBlock/releases/tag/data-" + release.date;

test("localized offline downloads use the other host, check files locally and fit a narrow screen", async t => {
    const browser = await chromium.launch({channel: "chromium"});
    t.after(() => browser.close());
    const page = await browser.newPage({serviceWorkers: "block"});
    page.setDefaultTimeout(5000);
    const requests = [], errors = [];
    let hosted = true;
    page.on("pageerror", error => errors.push(error.message));
    page.on("request", request => requests.push(request.url()));
    await page.route("**/*", route => {
        const url = new URL(route.request().url());
        const lang = Object.keys(roots).find(lang => url.pathname === roots[lang] + "data/");
        if (lang) return route.fulfill({contentType: "text/html", body: offlinePage(lang, hosted)});
        if (url.pathname === "/theme.js") return route.fulfill({
            contentType: "text/javascript", path: fileURLToPath(new URL("../site/theme.js", import.meta.url)),
        });
        if (url.pathname === "/icon.png") return route.fulfill({status: 204});
        return route.abort();
    });
    const fits = () => page.evaluate(() => document.documentElement.scrollWidth <= innerWidth);
    for (const origin of release.origins) {
        const alternate = release.origins.find(host => host !== origin);
        for (const [lang, root] of Object.entries(roots)) {
            await page.goto(origin + root + "data/");
            const label = origin + root;
            assert.equal(await page.locator("h1").textContent(), offlineTitle(lang));
            assert.equal(await page.locator("a.brand").getAttribute("href"), root);
            assert.equal(await page.locator(".brand img").getAttribute("src"), "/icon.png");
            assert.equal(await page.locator(".download").getAttribute("href"), archive);
            assert.equal(await page.locator("#alternative").getAttribute("href"), alternate + archive);
            assert.equal(await page.locator("footer a").first().getAttribute("href"), source);
            assert.equal(await page.locator("#digest").textContent(), release.sha256);
            await page.locator(".verify summary").click();
            for (const width of [1280, 320]) {
                await page.setViewportSize({width, height: 760});
                assert.ok(await fits(), label + width);
                await page.click(".languages summary");
                assert.ok(await fits(), label + " language menu");
                for (const [locale, prefix] of Object.entries(roots)) {
                    assert.equal(await page.locator('[hreflang="' + locale + '"]').getAttribute("href"), prefix + "data/");
                }
                await page.click(".languages summary");
            }
            const count = requests.length;
            await page.setInputFiles("#archive", {name: "wrong.zip", mimeType: "application/zip", buffer: Buffer.from("PK")});
            const status = page.locator('#result[data-match="false"]');
            assert.equal(await status.textContent(), await status.getAttribute("data-bad"));
            assert.ok(await fits(), label + " invalid file");
            assert.equal(requests.length, count, "a local ZIP selection must not send any request");
        }
    }
    // Same byte length forces the actual Web Crypto SHA-256 check.
    await page.setInputFiles("#archive", []);
    const before = requests.length;
    await page.setInputFiles("#archive", {name: "same-size.zip", mimeType: "application/zip", buffer: Buffer.alloc(release.bytes)});
    await page.waitForSelector('#result[data-match="false"]');
    assert.equal(requests.length, before);
    await page.goto("https://preview.example/en/data/");
    assert.equal(await page.locator("#alternative").getAttribute("href"), source);
    hosted = false;
    await page.reload();
    assert.equal(await page.locator(".download").getAttribute("href"), source);
    assert.equal(await page.locator(".download[download], #alternative").count(), 0);
    assert.deepEqual(errors, []);
});
