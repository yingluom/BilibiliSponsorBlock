import fs from "node:fs/promises";
import { expect, test } from "./fixtures/extension";

const tokenKey = "bsbCommunityInstallToken";
const nameKey = "communityLocalName:https://backup.example/community";
const token = "123e4567-e89b-42d3-a456-426614174000";

test("exports and restores a community backup through the settings page", async ({
    extensionId, extensionPage, extensionServiceWorker,
}, testInfo) => {
    await extensionServiceWorker.evaluate(async ({ tokenKey, nameKey, token }) => {
        await chrome.storage.local.set({ [tokenKey]: token, [nameKey]: "Backup regression name" });
    }, { tokenKey, nameKey, token });
    await extensionPage.goto(`chrome-extension://${extensionId}/options/options.html#import`);
    const local = extensionPage.locator('[data-sync-type="local"][data-sync="*"]');
    await expect(local).toBeVisible();

    await local.locator(".trigger-button").click();
    await expect(local.locator(".option-hidden-section")).toBeVisible();
    const preview = JSON.parse(await local.locator(".option-text-box").inputValue());
    expect(preview[tokenKey]).toBeUndefined();
    expect(preview[nameKey]).toBeUndefined();
    expect(preview.__communityIdentity).toMatchObject({ [tokenKey]: token, [nameKey]: "Backup regression name" });

    const downloadEvent = extensionPage.waitForEvent("download");
    await local.locator(".download-button").click();
    const download = await downloadEvent;
    const backupPath = testInfo.outputPath("community-backup.json");
    await download.saveAs(backupPath);
    const saved = JSON.parse(await fs.readFile(backupPath, "utf8"));
    expect(saved[tokenKey]).toBeUndefined();
    expect(saved[nameKey]).toBeUndefined();
    expect(saved.__communityIdentity).toEqual(preview.__communityIdentity);

    // A different installation identity and older (duplicate) raw keys
    // must not override the valid canonical backup values.
    await extensionServiceWorker.evaluate(async ({ tokenKey, nameKey }) => {
        await chrome.storage.local.remove([tokenKey, nameKey]);
    }, { tokenKey, nameKey });
    saved[tokenKey] = "123e4567-e89b-42d3-a456-426614174001";
    saved[nameKey] = "Stale duplicate name";
    await fs.writeFile(backupPath, JSON.stringify(saved));
    extensionPage.once("dialog", (dialog) => dialog.accept());
    const reload = extensionPage.waitForEvent("load");
    await local.locator("#importLocalOptions").setInputFiles(backupPath);
    await reload;
    await expect(local).toBeVisible();
    expect(await extensionServiceWorker.evaluate(async (keys) => {
        return chrome.storage.local.get(keys);
    }, [tokenKey, nameKey])).toEqual({ [tokenKey]: token, [nameKey]: "Backup regression name" });
});
