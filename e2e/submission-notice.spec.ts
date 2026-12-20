import { expect, test } from "./fixtures/extension";
import { defaultMockBvid, defaultMockCid, routeMockBilibiliVideoPage } from "./support/bilibiliPage";
import { writeSyncStorage } from "./support/extensionStorage";
import {
    assertSubmissionNoticeActionTypeSwitching,
    closeSubmissionNotice,
    openSubmissionNoticeWithImportedSegment,
    waitForBilibiliContentScript,
} from "./support/submissionNotice";

test.beforeEach(async ({ extensionPage }) => {
    await routeMockBilibiliVideoPage(extensionPage);
    await extensionPage.goto(`https://www.bilibili.com/video/${defaultMockBvid}/`);
    await expect(extensionPage.locator("#bilibili-player video")).toBeVisible();
});

test("opens submission notice and switches action types", async ({
    extensionPage,
    extensionServiceWorker,
    sendContentMessage,
}) => {
    const response = await waitForBilibiliContentScript(extensionPage, sendContentMessage);
    expect(response.videoID).toBe(`${defaultMockBvid}+${defaultMockCid}`);
    await openSubmissionNoticeWithImportedSegment(extensionPage, extensionServiceWorker, sendContentMessage);
    await assertSubmissionNoticeActionTypeSwitching(extensionPage);
    await closeSubmissionNotice(extensionPage);
});

test("submission and category help open offline without losing the draft", async ({
    extensionPage: page, extensionContext, extensionServiceWorker, extensionId, sendContentMessage,
}) => {
    await waitForBilibiliContentScript(page, sendContentMessage);
    await openSubmissionNoticeWithImportedSegment(page, extensionServiceWorker, sendContentMessage);
    const notice = page.locator("#submissionNoticeContainer");
    const targets = [
        [notice.locator("#sponsorSkipNoticeSecondRowSubmissionNotice button").first(), "submit"],
        [notice.locator("#sponsorTimeCategoriesHelpButtonSubmissionNotice0"), "category-sponsor"],
    ] as const;
    await extensionContext.setOffline(true);
    try {
        for (const [button, anchor] of targets) {
            const newTab = extensionContext.waitForEvent("page");
            await button.click();
            const guide = await newTab;
            await expect(guide).toHaveURL("chrome-extension://" + extensionId + "/help/index.html#" + anchor);
            await expect(guide.locator("#" + anchor)).toHaveJSProperty("open", true);
            await expect(guide.locator("#" + anchor + " > summary")).toBeInViewport();
            await guide.close();
            await expect(notice.locator("#sponsorTimeCategoriesSubmissionNotice0")).toHaveValue("sponsor");
        }
    } finally {
        await extensionContext.setOffline(false);
    }
});

test('submission category visibility follows account canSubmit permissions and the display toggle', async ({ extensionPage: page, extensionServiceWorker, sendContentMessage }) => {
    await waitForBilibiliContentScript(page, sendContentMessage);
    await writeSyncStorage(extensionServiceWorker, { showCategoryWithoutPermission: false,
        permissions: { sponsor: { canSubmit: true }, selfpromo: { canSubmit: false }, intro: false } });
    await openSubmissionNoticeWithImportedSegment(page, extensionServiceWorker, sendContentMessage);
    await expect(page.locator('#sponsorTimeCategoriesSubmissionNotice0 option[value="selfpromo"]')).toHaveCount(0);
    await expect(page.locator('#sponsorTimeCategoriesSubmissionNotice0 option[value="intro"]')).toHaveCount(0);
    await expect(page.locator('#sponsorTimeCategoriesSubmissionNotice0 option[value="sponsor"]')).toHaveCount(1);
    await expect(page.locator('#sponsorTimeCategoriesSubmissionNotice0 option[value="padding"]')).toHaveCount(1);
    await writeSyncStorage(extensionServiceWorker, { showCategoryWithoutPermission: true });
    await expect(page.locator('#sponsorTimeCategoriesSubmissionNotice0 option[value="selfpromo"]')).toHaveCount(1);
    await expect(page.locator('#sponsorTimeCategoriesSubmissionNotice0 option[value="intro"]')).toHaveCount(1);
    await writeSyncStorage(extensionServiceWorker, { showCategoryWithoutPermission: false });
    await expect(page.locator('#sponsorTimeCategoriesSubmissionNotice0 option[value="selfpromo"]')).toHaveCount(0);
});
