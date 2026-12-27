import { test, expect } from "./fixtures/extension";
import { writeSyncStorage, readSyncStorage } from "./support/extensionStorage";

test("compares configured nodes locally without changing the selected server", async ({
    extensionPage: page, extensionContext, extensionId, extensionServiceWorker: worker,
}) => {
    const host = "https://routes.test";
    const primary = host + "/community";
    const mirror = host + "/legacy";
    const serverPreferences = {
        migratedFrom: "0.16.0", primary, followOfficial: false, added: [mirror], excludedIds: [],
    };
    await writeSyncStorage(worker, { serverPreferences });
    const paths: string[] = [];
    await extensionContext.route(host + "/**", route => {
        const url = new URL(route.request().url());
        paths.push(url.pathname + url.search);
        const body = url.pathname.endsWith("/ready")
            ? (url.pathname.startsWith("/community") ? JSON.stringify({ ready: true }) : "OK")
            : url.pathname.startsWith("/community") ? "[]" : "<html>maintenance</html>";
        return route.fulfill({ status: 200, body, headers: { "access-control-allow-origin": "*" } });
    });
    await page.goto(`chrome-extension://${extensionId}/options/options.html#advanced`);
    await page.locator(".server-comparison summary").click();
    const button = page.locator("#compareServerNodes");
    await button.click();
    const rows = page.locator("#nodeTimingResults li");
    await expect(rows).toHaveCount(2);
    await expect(rows.first()).toContainText(primary);
    await expect(rows.first()).toHaveText(/\d+ ms.*\d+ ms/);
    await expect(rows.first()).toContainText(await worker.evaluate(() => chrome.i18n.getMessage("nodeSampleEmpty")));
    await expect(rows.locator(".node-apply-primary, .node-timing-badge")).toHaveCount(0);
    const unverified = await worker.evaluate(() => chrome.i18n.getMessage("nodeUnverified"));
    await expect(rows.last()).toContainText(unverified);
    expect(paths.sort()).toEqual([
        "/community/api/ready", "/community/api/segments?bv=BV111421b7mp&cid=1616064807",
        "/legacy/api/ready", "/legacy/api/skipSegments/0000",
    ]);
    await expect(button).toBeEnabled();
    expect(await readSyncStorage(worker, "serverPreferences")).toEqual(serverPreferences);
});
