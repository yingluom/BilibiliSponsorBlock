import { expect, test } from "./fixtures/extension";

test("@real checks the public GitHub Releases endpoint from the unpacked extension", async ({extensionId, extensionPage: page}) => {
    await page.goto(`chrome-extension://${extensionId}/options/options.html`);
    await page.locator("#communityUiLanguage").selectOption("en");
    const check = page.getByRole("button", { name: "Check for updates" });
    const request = page.waitForResponse("https://api.github.com/repos/yingluom/BilibiliSponsorBlock/releases/latest");
    await check.click();
    expect((await request).status()).toBe(200);
    await expect(page.locator("#communityUpdateStatus")).toHaveText(
        /^(This build is newer than the published release\.|You have the latest release\.|Available: community-)/,
    );
});
