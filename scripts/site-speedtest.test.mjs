import assert from "node:assert/strict";
import test from "node:test";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";
import { speedtestPage } from "../site/speedtest.mjs";
import { classifyLookup, classifyReady } from "../site/health-check.mjs";

test("node tests respect local mirror selection and copy only usable results", async t => {
    const browser = await chromium.launch({channel: "chromium"});
    t.after(() => browser.close());
    const page = await browser.newPage({ viewport: { width: 320, height: 720 } });
    const base = "https://speedtest.example/";
    const requests = [];
    await page.route("**/*", route => {
        const url = new URL(route.request().url());
        if (url.href === base) return route.fulfill({ contentType: "text/html", body: speedtestPage("zh-CN") });
        const name = url.pathname.slice(1);
        if (url.origin + "/" === base && ["speedtest.js", "theme.js", "health-check.mjs"].includes(name)) {
            return route.fulfill({contentType: "text/javascript", path: fileURLToPath(new URL("../site/" + name, import.meta.url))});
        }
        if (!url.pathname.includes("/api/")) return route.abort();
        requests.push(url.hostname);
        const segments = [{videoID:"BV111421b7mp", startTime:1, endTime:3}];
        return route.fulfill({
            json: url.pathname.endsWith("/ready") ? {ready:true} : url.hostname === "empty.example" ? [] : segments,
            headers: {"Access-Control-Allow-Origin":"*"},
        });
    });
    // Simulate a browser without clipboard access and read the manual copy field.
    await page.addInitScript(() => Object.defineProperty(navigator, "clipboard", {value: undefined}));
    await page.goto(base);
    await page.waitForSelector("#speedtestBody tr[data-fastest]");
    assert.equal(requests.length, 2);
    const primary = page.locator("#speedtestBody tr:first-child");
    assert.equal(await primary.locator("code").isVisible(), false);
    await primary.locator("summary").click({timeout: 2500});
    assert.ok(await primary.locator("code").isVisible());
    assert.match(await primary.locator("code").innerText(), /\.workers\.dev\/community$/);
    assert.ok(!requests.includes("127.0.0.1"));
    await page.check("#includeLocal");
    await page.waitForSelector("#speedtestBody tr:nth-child(2)");
    await page.waitForSelector("#runSpeedtest:enabled");
    assert.equal(requests.filter(host => host === "127.0.0.1").length, 2);
    await page.fill("#customNodeUrl", "http://10.0.example.org/readonly");
    await page.click("#addNodeForm button");
    assert.ok(await page.locator("#customNodeUrl").evaluate(input => !input.checkValidity()));
    assert.ok(!requests.includes("10.0.example.org"));
    await page.fill("#customNodeUrl", "https://empty.example/readonly");
    await page.click("#addNodeForm button");
    await page.waitForSelector("#speedtestBody [data-state=offline]");
    await page.click("#copyJson");
    const list = JSON.parse(await page.locator("#speedtestStatus textarea").inputValue());
    assert.equal(list.schemaVersion, 4);
    assert.equal(list.nodes.length, 2);
    assert.ok(list.nodes.every(node => !node.address.includes("empty.example")));
    assert.ok(list.nodes[0].lookupMs <= list.nodes[1].lookupMs);
    await page.click("#resetNodes");
    await page.waitForSelector("#speedtestBody tr:only-child");
    assert.equal(await page.isChecked("#includeLocal"), false);
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= 320));
});

test("node validation requires a matching video, part and legal time ranges", () => {
    const row = {videoID: "BV111421b7mp", startTime: 1, endTime: 2};
    assert.equal(classifyLookup([row, {...row, endTime: 1, actionType: "poi"},
        {...row, startTime: 0, endTime: 0, actionType: "full"}]), "ok");
    for (const change of [{videoID: "BV211421b7mp"}, {cid: 1}, {startTime: -1}, {endTime: 1}, {endTime: Infinity}]) {
        assert.equal(classifyLookup([row, {...row, ...change}]), "invalid");
    }
    for (const [segments, state] of [[[], "empty"], [[{}], "invalid"], [[{segment: [0, 4]}], "ok"]]) {
        assert.equal(classifyLookup([{videoID: row.videoID, segments}], false), state);
    }
    assert.equal(classifyReady({ready: false}), "notReady");
    assert.equal(classifyReady({ready: true, readOnly: true}), "readOnly");
});

test("saved mirrors wait for explicit testing, temporary URLs expire and failed nodes stay out of exports", async t => {
    const browser = await chromium.launch({channel: "chromium"});
    t.after(() => browser.close());
    const page = await browser.newPage({viewport: {width: 320, height: 720}});
    page.setDefaultTimeout(5000);
    const base = "https://speedtest.example/";
    const requests = [];
    const storageKey = "bsbSpeedtestCustomNodes";
    const errors = [];
    page.on("pageerror", error => errors.push(error.message));
    let locale = "en";
    await page.clock.install();
    await page.addInitScript(() => {
        Object.defineProperty(navigator, "clipboard", {value: undefined});
        const request = window.fetch;
        window.fetch = (url, options) => String(url).startsWith("https://timeout.example/")
            ? Promise.reject(new DOMException("timeout", "TimeoutError")) : request(url, options);
    });
    await page.route("**/*", route => {
        const url = new URL(route.request().url());
        const name = url.pathname.slice(1);
        if (url.href === base) return route.fulfill({contentType: "text/html", body: speedtestPage(locale)});
        if (url.origin + "/" === base && ["speedtest.js", "theme.js", "health-check.mjs"].includes(name)) {
            return route.fulfill({contentType: "text/javascript", path: fileURLToPath(new URL("../site/" + name, import.meta.url))});
        }
        if (!url.pathname.includes("/api/")) return route.abort();
        requests.push(url.hostname);
        const headers = {"Access-Control-Allow-Origin": "*"};
        if (url.hostname === "offline.example") return route.abort();
        if (url.hostname === "broken.example") return route.fulfill({headers, status: 503});
        if (url.hostname === "limited.example") return route.fulfill({headers, status: 429});
        if (url.hostname === "invalid.example") return route.fulfill({headers, body: "<html>"});
        if (url.hostname === "oversize.example") return route.fulfill({headers, body: " ".repeat(524289) + "OK"});
        const json = url.pathname.endsWith("/ready") ? {ready: true, readOnly: url.hostname === "nas.example"} :
            [{videoID: "BV111421b7mp", startTime: 1, endTime: 3}];
        return route.fulfill({headers, json});
    });
    const add = async (host, remember = false) => {
        await page.fill("#customNodeUrl", "https://" + host + "/readonly");
        if (remember) await page.check("#rememberNode");
        await page.click("#addNodeForm button");
        await page.waitForSelector("#runSpeedtest:enabled");
    };
    const find = host => page.locator("#speedtestBody tr").filter({hasText: host});
    const saved = () => page.evaluate(key => localStorage.getItem(key), storageKey);
    await page.goto(base);
    await page.waitForSelector("#speedtestBody tr[data-fastest]");
    await add("temp.example");
    assert.equal(await saved(), null);
    await add("nas.example", true);
    assert.deepEqual(JSON.parse(await saved()), ["https://nas.example/readonly"]);
    assert.equal(requests.length, 6);
    for (locale of ["zh-CN", "zh-TW", "ja", "en"]) {
        requests.length = 0;
        await page.reload();
        await page.waitForSelector("#speedtestBody tr[data-fastest]");
        assert.equal(requests.length, 2);
        assert.ok(requests.every(host => host.endsWith(".workers.dev")));
        assert.equal(await find("temp.example").count(), 0);
        assert.ok(await find("nas.example").locator("[data-state=waiting]").isVisible());
        await find("nas.example").locator("button").first().click();
        await page.waitForSelector("#runSpeedtest:enabled");
        assert.deepEqual(requests.slice(2), ["nas.example", "nas.example"]);
        assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= 320));
    }
    assert.match(await find("nas.example").locator(".speedtest-badge").textContent(), /Read-only/);
    for (const [host, problem] of [
        ["offline", "Connection failed"], ["timeout", "Timed out"], ["broken", "HTTP 503"],
        ["invalid", "Invalid response"], ["oversize", "Invalid response"], ["limited", "Rate limited. Try later."],
    ]) {
        await add(host + ".example");
        assert.equal(await find(host + ".example").locator(".speedtest-badge").textContent(), problem);
    }
    await page.click("#copyJson");
    const list = JSON.parse(await page.locator("#speedtestStatus textarea").inputValue());
    assert.equal(list.nodes.length, 2);
    const total = requests.length;
    await page.clock.fastForward(301000);
    assert.ok(await page.locator("#copyJson").isDisabled());
    assert.equal(await page.locator("tr[data-fastest]").count(), 0);
    await find("nas.example").locator("button").last().click();
    assert.equal(await saved(), null);
    await page.click("#resetNodes");
    assert.equal(requests.length, total);
    await page.evaluate(() => { Storage.prototype.setItem = () => { throw Error("Unavailable"); }; });
    await add("private.example", true);
    assert.ok(await page.locator("#storage-warning").isVisible());
    assert.ok(await find("private.example").isVisible());
    assert.equal(await saved(), null);
    assert.deepEqual(errors, []);
});
