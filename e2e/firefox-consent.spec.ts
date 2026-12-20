import { expect, test } from "./fixtures/extension";
import { writeLocalStorage } from "./support/extensionStorage";

// Simulate only the Firefox permissions API in the disposable Chromium profile.
// No real browser permission is requested or granted by these tests.
for (const [path, selector] of [
    ["options/options.html", "#firefoxEnableCommunity"],
    ["popup.html", "#popupFirefoxEnableCommunity"],
]) {
    test(path + " shows a denied Firefox permission and lets the user retry", async ({
        extensionId, extensionPage: page, extensionServiceWorker: worker,
    }) => {
        await writeLocalStorage(worker, { communityUiLanguage: "en" });
        await page.addInitScript(() => {
            let granted = false;
            let attempts = 0;
            const calls: string[] = [];
            Object.defineProperty(window, "browser", { configurable: true, value: {
                ...chrome,
                runtime: { ...chrome.runtime, getBrowserInfo: async () => ({ name: "Firefox" }) },
                permissions: {
                    ...chrome.permissions,
                    getAll: async () => {
                        calls.push("getAll");
                        return { data_collection: granted ? ["authenticationInfo"] : [] };
                    },
                    request: async (permissions: { data_collection: string[] }) => {
                        calls.push("request:" + permissions.data_collection.join(","));
                        granted = ++attempts > 1;
                        return granted;
                    },
                },
            } });
            Object.assign(window, { permissionCalls: calls });
        });
        await page.goto("chrome-extension://" + extensionId + "/" + path);
        const button = page.locator(selector);
        await expect(button).toBeVisible();
        const calls = () => page.evaluate(() => (window as unknown as { permissionCalls: string[] }).permissionCalls);
        const initial = await calls();
        expect(initial).toContain("getAll");
        expect(initial.some(call => call.startsWith("request:"))).toBe(false);
        await button.click();
        await expect(page.getByText(/Firefox optional community contribution permission/)).toBeVisible();
        await expect(button).toBeEnabled();
        expect((await calls())[initial.length]).toBe("request:authenticationInfo");
        await button.click();
        await expect(button).toBeHidden();
        expect((await calls()).filter(call => call.startsWith("request:"))).toEqual([
            "request:authenticationInfo", "request:authenticationInfo",
        ]);
    });
}
