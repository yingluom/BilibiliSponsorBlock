import { expect, test } from "./fixtures/extension";
import { defaultMockBvid, defaultMockCid, routeMockBilibiliVideoPage } from "./support/bilibiliPage";
import { writeSyncStorage, writeLocalStorage } from "./support/extensionStorage";
import { openEmbeddedPopup } from "./support/popup";
import { waitForBilibiliContentScript } from "./support/submissionNotice";

test("@local-server reupload source is filled locally, submitted explicitly and refresh can be retried", async ({
    extensionContext, extensionPage: page, extensionServiceWorker: worker, sendContentMessage,
}) => {
    const base = "http://127.0.0.1:9891/community";
    const source = "abcdefghijk";
    let submissions = 0, refreshes = 0;
    await writeLocalStorage(worker, { communityUiLanguage: "en" });
    await writeSyncStorage(worker, {
        serverPreferences: { migratedFrom: "0.16.0", primary: base, followOfficial: false, excludedIds: [], added: [] },
        autoHideInfoButton: false, showPortVideoButton: true, trackViewCount: false,
    });
    await extensionContext.route(base + "/**", async route => {
        const path = new URL(route.request().url()).pathname;
        if (path.endsWith("/portVideo")) {
            const body = route.request().postDataJSON();
            expect(body.ytbID).toBe(source);
            expect(body.pageSource).toBe(source);
            if (++submissions === 1) return route.fulfill({ status: 422, json: { error: "no_matching_segments" } });
            return route.fulfill({ json: {
                UUID: "binding", ytbID: source, bvID: defaultMockBvid, cid: defaultMockCid, votes: 0, locked: false,
            } });
        }
        if (path.endsWith("/updatePortedSegments")) {
            expect(route.request().postDataJSON().UUID).toBe("binding");
            if (++refreshes === 1) return route.fulfill({ status: 429, json: { error: "daily_capacity" } });
            return route.fulfill({ json: { ok: true } });
        }
        return route.fulfill({ json: [] });
    });
    await routeMockBilibiliVideoPage(page);
    await page.goto(`https://www.bilibili.com/video/${defaultMockBvid}/`);
    await waitForBilibiliContentScript(page, sendContentMessage);
    const popup = await openEmbeddedPopup(page);
    const input = popup.locator(".portVideoInput");
    const action = popup.locator(".portVideoButton");
    await expect(input).toBeVisible();
    await page.evaluate(() => {
        const desc = document.createElement("div");
        desc.className = "basic-desc-info";
        desc.innerHTML = '<span class="desc-info-text">https://youtu.be/abcdefghijk https://youtu.be/lmnopqrstuv</span>';
        document.body.prepend(desc);
    });
    await action.click();
    await expect(popup.getByText(/must identify a single/)).toBeVisible();
    await expect(input).toHaveValue("");
    await page.locator(".basic-desc-info .desc-info-text").first().evaluate(el => {
        el.textContent = "https://youtu.be/abcdefghijk?t=30";
    });
    await action.click();
    await expect(input).toHaveValue(source);
    expect(submissions).toBe(0);
    await input.fill("%xx");
    await action.click();
    await expect(popup.getByText(/valid YouTube/)).toBeVisible();
    expect(submissions).toBe(0);
    await input.fill(source);
    await action.click();
    await expect(popup.getByText(/No sponsor segments match/)).toBeVisible();
    await expect(input).toHaveValue(source);
    await expect(action).toBeEnabled();
    await action.click();
    await expect(popup.locator(".portSourceLink")).toHaveText(source);
    await expect(popup.locator(".portAction")).toHaveCount(1);
    const refresh = popup.locator(".portRefresh");
    await refresh.click();
    await expect.poll(() => refreshes).toBe(1);
    await expect(refresh).toBeEnabled();
    await refresh.click();
    await expect(popup.getByText("Updated!", { exact: true })).toBeVisible();
    expect(refreshes).toBe(2);
    expect(submissions).toBe(2);
});
