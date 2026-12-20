import { expect, test } from "./fixtures/extension";
import { writeLocalStorage, writeSyncStorage } from "./support/extensionStorage";

test("the quick start renders in four languages and opens settings only on request", async ({
    extensionId, extensionPage: page, extensionServiceWorker: worker,
}) => {
    const base = "chrome-extension://" + extensionId;
    const site = "https://yingluom.github.io/";
    await page.setViewportSize({ width: 320, height: 640 });
    for (const [language, title, label, guide, sponsor] of [
        ["zh-CN", "快速上手", "打开设置", "标注提交指南", "付费推广"],
        ["zh-TW", "快速上手", "開啟設定", "標記提交指南", "付費推廣"],
        ["en", "Quick start", "Open settings", "How to submit a segment", "Paid promotions"],
        ["ja", "使い方", "設定を開く", "区間の投稿ガイド", "報酬を伴う"],
    ]) {
        await writeLocalStorage(worker, { communityUiLanguage: language });
        await writeSyncStorage(worker, { darkMode: language === "ja" });
        await page.goto(base + "/help/index.html");
        await expect(page.locator("html")).toHaveAttribute("lang", language);
        await expect(page.locator("html")).toHaveAttribute("data-theme", language === "ja" ? "dark" : "light");
        await expect(page.locator("h1")).toHaveText(title);
        await expect(page.locator(".primary")).toHaveText(label);
        await expect(page.locator("iframe")).toHaveCount(0);
        await expect(page.locator("body")).not.toContainText("__MSG_");
        await expect(page.locator('a[data-site="privacy/"]')).toHaveAttribute("href", site + language + "/privacy/");
        const prefix = language === "zh-CN" ? "" : language + "/";
        await expect(page.locator('a[data-site="u/"]')).toHaveAttribute("href", site + prefix + "u/");
        await expect(page.locator('a[data-site="n/"]')).toHaveAttribute("href", site + prefix + "n/");
        await expect(page.locator('a[href="../LICENSE"]')).toHaveText("GPL-3.0");
        await expect(page.locator("footer")).toContainText("hanydd");
        await expect(page.locator('a[href*="hanydd/BilibiliSponsorBlock/wiki"]')).toHaveCount(0);
        await expect(page.locator("#submit > summary")).toHaveText(guide);
        await expect(page.locator("#submit")).toHaveJSProperty("open", false);
        await page.goto(base + "/help/index.html#category-sponsor");
        await expect(page.locator("#category-sponsor p")).toBeVisible();
        await expect(page.locator("#category-sponsor p")).toContainText(sponsor);
        await expect(page.locator("#categoryGuide details")).toHaveCount(12);
        for (const part of ["summary", "p"]) {
            const labels = await page.locator("#categoryGuide " + part).allTextContents();
            expect(labels.every(text => text.trim() && !text.includes("__MSG_"))).toBe(true);
            if (language === "en") expect(labels.join(" ")).not.toMatch(/[\u4e00-\u9fff]/);
        }
        expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
        await page.goto("about:blank");
    }
    await page.goto(base + "/help/index.html");
    await page.locator(".primary").click();
    await expect(page).toHaveURL(base + "/options/options.html#behavior");
    await expect(page.locator("#openSettingsSearch")).toHaveAccessibleName("設定を検索");
    await expect(page.locator("#sponsorOptionsRow a").first()).toHaveAttribute("href", base + "/help/index.html#category-sponsor");
});
