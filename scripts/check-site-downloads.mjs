import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { chromium } from "@playwright/test";
import { stableVersion } from "../site/home.mjs";

// Exercise the generated pages and their actual scripts, without contacting a store or the API.
const root = mkdtempSync(join(tmpdir(), "bsb-site-"));
const base = "https://site.test";
const targets = {
    ch: "https://chromewebstore.google.com/detail/jknlpoolafhfiiokeflifkdkdpngmbbe",
    e: "https://microsoftedge.microsoft.com/addons/detail/pchlimppjijogdbbpchdecmjkkhedlpb",
    fx: "https://addons.mozilla.org/firefox/addon/bilibilisponsorblock-community/",
    ez: `https://github.com/yingluom/BilibiliSponsorBlock/releases/download/community-${stableVersion}/Edge-BilibiliSponsorBlock-Community-${stableVersion}.zip`,
};

async function checkReadmeIcons(browser) {
    const page = await browser.newPage();
    const logo = "public/icons/IconSponsorBlocker256px.png";
    const stores = {
        "docs/media/chrome.png": targets.ch,
        "docs/media/edge.png": targets.e,
        "docs/media/firefox.png": targets.fx,
    };
    for (const path of [logo, ...Object.keys(stores)]) {
        const png = readFileSync(path);
        assert.equal(png.toString("ascii", 1, 4), "PNG", path);
        assert.ok(!png.includes("acTL"), path + " must be static");
    }
    for (const [file, locale] of [
        ["README.md", "/"], ["README.en.md", "/en/"],
        ["README.zh-TW.md", "/zh-TW/"], ["README.ja.md", "/ja/"],
    ]) {
        // Parse the actual linked images without running README markup or fetching URLs.
        const links = await page.evaluate(source => {
            const template = document.createElement("template");
            template.innerHTML = source;
            return Array.from(template.content.querySelectorAll("a[href] img"), img =>
                [img.getAttribute("src"), img.closest("a").getAttribute("href")]);
        }, readFileSync(file, "utf8"));
        for (const [src, href] of Object.entries({ [logo]: `https://yingluom.github.io${locale}#install`, ...stores })) {
            assert.deepEqual(links.filter(([path]) => path === src), [[src, href]], file + " " + src);
        }
    }
    await page.close();
    console.log("README installation icons OK");
}

let browser;
try {
    execFileSync(process.execPath, ["site/build-pages.mjs", root]);
    const redirects = readFileSync(join(root, "_redirects"), "utf8").split(/\r?\n/);
    for (const [slug, url] of Object.entries(targets)) {
        assert.ok(redirects.includes(`/${slug} ${url} 302`), "Pages redirect " + slug);
        assert.ok(readFileSync(join(root, slug, "index.html"), "utf8").includes("0; url=" + url + '"'), "HTML redirect " + slug);
    }
    const installHints = {
        "/": "跳转到安装选项", "/zh-CN/": "跳转到安装选项", "/zh-TW/": "前往安裝選項",
        "/en/": "Go to installation options", "/ja/": "インストール方法を見る",
    };
    for (const prefix of ["/", "/zh-TW/", "/en/", "/ja/"]) {
        for (const subpage of ["c", "u", "n"]) {
            const source = readFileSync(join(root, prefix, subpage, "index.html"), "utf8");
            assert.ok(source.includes(`<a class="brand" href="${prefix}">`), prefix + subpage + " brand returns home");
        }
    }
    browser = await chromium.launch({ channel: "chromium" });
    await checkReadmeIcons(browser);
    for (const [agent, target, width] of [
        ["Chrome/140.0 Edg/140.0", "/e", 1280], ["Chrome/140.0", "/ch", 1024],
        ["Firefox/140.0", "/fx", 768], ["Android Mobile Firefox/142.0", "/fx", 390],
        ["Android Mobile Chrome/140.0 EdgA/140.0", "/k", 320],
    ]) {
        const page = await browser.newPage({ userAgent: "Mozilla/5.0 " + agent, viewport: { width, height: 800 } });
        const errors = [];
        page.on("pageerror", error => errors.push(error.message));
        await page.route("**/*", route => {
            const { origin, pathname } = new URL(route.request().url());
            if (origin !== base) return route.abort();
            const path = join(root, pathname.endsWith("/") ? pathname + "index.html" : pathname);
            return route.fulfill({ path, ...(path.endsWith(".mjs") && { contentType: "text/javascript" }) });
        });
        for (const [locale, hint] of Object.entries(installHints)) {
            await page.goto(base + locale);
            const label = agent + " " + locale;
            assert.equal(await page.locator("#browser-download").getAttribute("href"), target, label);
            assert.equal(await page.locator('.store-strip a[href="/e"], #install a[href="/e"]').count(), 2, label);
            assert.equal(await page.locator('#install a[href="/ez"]').count(), 1, label);
            assert.equal(await page.locator('link[rel="alternate"]').count(), 4, label);
            assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), label + " overflows");
            const brand = page.locator("nav a.brand");
            assert.equal(await brand.getAttribute("href"), "#install", label);
            assert.equal(await brand.getAttribute("title"), hint, label);
            assert.equal(await brand.getAttribute("aria-label"), (await brand.textContent()) + " · " + hint, label);
            assert.equal(await brand.locator("img").getAttribute("src"), "/icon.png", label);
            if (width === 1024) await brand.press("Enter");
            else await brand.locator("img").click();
            assert.equal(page.url(), base + locale + "#install", label);
            assert.ok(await page.evaluate(() => {
                const nav = document.querySelector("nav").getBoundingClientRect();
                const title = document.querySelector("#install-title").getBoundingClientRect();
                return document.activeElement.id === "install" && title.top >= Math.max(0, nav.bottom) && title.bottom <= innerHeight;
            }), label + " installation heading should be focused and visible below the navigation");
            assert.deepEqual(errors, [], label);
        }
        await page.close();
        console.log(agent, target, width, "OK");
    }
} finally {
    await browser?.close();
    rmSync(root, { recursive: true, force: true });
}
