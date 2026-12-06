import { expect, test } from "./fixtures/extension";

const api = "https://api.github.com/repos/yingluom/BilibiliSponsorBlock/releases/latest";
const chromeAsset = "Chrome-community-stats.zip";
const downloadUrl = (tag: string) => `https://github.com/yingluom/BilibiliSponsorBlock/releases/download/${tag}/${chromeAsset}`;
const release = (tag: string) => ({
    draft: false, prerelease: false, tag_name: tag,
    assets: [{ name: chromeAsset, state: "uploaded", browser_download_url: downloadUrl(tag) }],
});

test("offers the trusted ZIP in four languages and does not downgrade", async ({extensionContext, extensionId, extensionPage: page}) => {
    let status = 200;
    let body: ReturnType<typeof release> = release("community-0.18.0-r10");
    await extensionContext.route(api, route => route.fulfill({
        status, json: body, headers: { "Access-Control-Allow-Origin": "*" },
    }));
    await page.goto(`chrome-extension://${extensionId}/options/options.html`);
    const check = page.locator("#communityUpdateCheck");
    const select = page.locator("#communityUiLanguage");
    const result = page.locator("#communityUpdateStatus");
    const download = page.locator("#communityUpdateDownload");
    for (const [lang, label, message] of [
        ["zh-CN", "检查更新", "发现新版：community-0.18.0-r10"],
        ["zh-TW", "檢查更新", "發現新版：community-0.18.0-r10"],
        ["ja", "更新を確認", "新しい版：community-0.18.0-r10"],
        ["en", "Check for updates", "Available: community-0.18.0-r10"],
    ]) {
        await select.selectOption(lang);
        await expect(check).toHaveText(label);
        await check.click();
        await expect(result).toHaveText(message);
        await expect(download).toHaveAttribute("href", downloadUrl("community-0.18.0-r10"));
    }
    for (const [tag, expected] of [
        ["community-0.18.0-r3", "You have the latest release."],
        ["community-0.18.0-r2", "This build is newer than the published release."],
    ]) {
        body = release(tag);
        await check.click();
        await expect(result).toHaveText(expected);
        await expect(download).toBeHidden();
        await expect(download).not.toHaveAttribute("href");
    }
    for (const invalid of [
        { ...release("community-0.18.0-r10"), prerelease: true },
        { ...release("community-0.18.0-r10"), assets: [] },
        { ...release("community-0.18.0-r10"), assets: [
            { name: chromeAsset, state: "uploaded", browser_download_url: "https://example.org/bad.zip" },
        ] },
    ]) {
        body = invalid;
        await check.click();
        await expect(result).toHaveText("Could not verify the latest release. Try again later.");
        await expect(download).toBeHidden();
    }
    status = 429;
    body = release("community-0.18.0-r10");
    await check.click();
    await expect(result).toHaveText("Could not verify the latest release. Try again later.");
    await expect(download).toBeHidden();
});
