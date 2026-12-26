import { expect, test } from "./fixtures/extension";
import { writeSyncStorage } from "./support/extensionStorage";
import { openEmbeddedPopup } from "./support/popup";
import { openRealBilibiliPage } from "./support/realBilibili";
import { waitForBilibiliContentScript } from "./support/submissionNotice";

test("@real popup follows wide mode on the real Bilibili player", async ({
    extensionPage: page,
    extensionServiceWorker,
    sendContentMessage,
}, testInfo) => {
    testInfo.setTimeout(120_000);
    const dismissLogin = page.locator(".bili-mini-close-icon");
    await page.addLocatorHandler(dismissLogin, () => dismissLogin.click());
    await page.setViewportSize({ width: 1440, height: 1080 });
    await writeSyncStorage(extensionServiceWorker, { autoHideInfoButton: false });
    await openRealBilibiliPage(page, testInfo,
        process.env.BSB_E2E_REAL_VIDEO_URL?.trim() || "https://www.bilibili.com/video/BV1JfLg6qEtf/");
    await waitForBilibiliContentScript(page, sendContentMessage);
    // The recommendation list can create its own preview player on hover.
    const player = page.locator(".bpx-player-container").filter({ has: page.locator("#bsbPlayerButtonContainer") });
    const wideButton = player.locator(".bpx-player-ctrl-wide");
    if (await player.getAttribute("data-screen") === "wide") await wideButton.click({ force: true });
    await expect(player).toHaveAttribute("data-screen", "normal");
    const popup = await openEmbeddedPopup(page);
    const container = page.locator("#sponsorBlockPopupContainer");
    const sidebar = page.locator(":is(#danmukuBox, .video-pod-above-modules__inner, .right-container-inner) > #sponsorBlockPopupContainer");
    await expect(sidebar).toBeVisible();
    await expect(popup.locator(".anticon-spin")).toHaveCount(0);
    await page.screenshot({ path: testInfo.outputPath("normal.png") });

    await wideButton.click({ force: true });
    await expect(player).toHaveAttribute("data-screen", "wide");
    await expect(container).toHaveClass("sb-popup-wide");
    await expect(popup.locator("#mainControls")).toBeVisible();
    for (const width of [1440, 1920]) {
        await page.setViewportSize({ width, height: 1080 });
        await expect.poll(async () => {
            const panel = await container.boundingBox();
            const video = await player.locator(".bpx-player-video-area").boundingBox();
            return panel && video && panel.x >= video.x && panel.x + panel.width <= video.x + video.width
                && panel.y >= video.y && panel.y + panel.height <= video.y + video.height;
        }).toBe(true);
        await page.screenshot({ path: testInfo.outputPath(`wide-${width}.png`) });
    }
    // The live site's redraw may discard extension-inserted children.
    await container.evaluate((element) => element.remove());
    await expect(container).toHaveClass("sb-popup-wide");
    await expect(popup.locator("#mainControls")).toBeVisible();
    await popup.locator("#toggleSwitch").click();
    await expect(popup.locator("#toggleSwitch")).toHaveAttribute("aria-checked", "false");
    await wideButton.click({ force: true });
    await expect(sidebar).toBeVisible();
    await expect(popup.locator("#mainControls")).toBeVisible();
    // The inner button stays still relative to its iframe while the outer column
    // slides back into place. Verify the actual hit target before clicking.
    const close = popup.locator(".sbCloseButton");
    await close.evaluate(element => element.scrollIntoView({ block: "center", behavior: "instant" }));
    await sidebar.evaluate(element => element.scrollIntoView({ block: "center", behavior: "instant" }));
    await expect.poll(async () => {
        const bounds = await close.boundingBox();
        if (!bounds) return false;
        return container.locator("iframe").evaluate(async (frame, point) => {
            const before = frame.getBoundingClientRect();
            for (let i = 0; i < 5; i++) {
                await new Promise<void>(resolve => requestAnimationFrame(() => resolve()));
                const now = frame.getBoundingClientRect();
                if (now.x !== before.x || now.y !== before.y) return false;
            }
            return document.elementFromPoint(point.x + point.width / 2, point.y + point.height / 2) === frame;
        }, bounds);
    }).toBe(true);
    await close.click({ timeout: 12_000 });
    await expect(container).toHaveCount(0);
});
