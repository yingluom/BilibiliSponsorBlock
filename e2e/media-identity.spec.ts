import { expect, test } from "./fixtures/extension";
import { defaultMockBvid, defaultMockCid, routeMockBilibiliVideoPage } from "./support/bilibiliPage";
import { waitForBilibiliContentScript } from "./support/submissionNotice";

test("reconciles a reused video's identity when metadata follows an early navigation signal", async ({
    extensionPage: page, sendContentMessage,
}) => {
    await routeMockBilibiliVideoPage(page);
    await page.goto(`https://www.bilibili.com/video/${defaultMockBvid}/`);
    await waitForBilibiliContentScript(page, sendContentMessage);
    await expect(page.locator("#bsbPlayerButtonContainer")).toHaveCount(1);
    await page.evaluate(({ bvid, cid }) => {
        const pageWindow = window as unknown as {
            __INITIAL_STATE__?: unknown;
            player: { getManifest: () => { bvid: string; cid: string; p: number } };
        };
        delete pageWindow.__INITIAL_STATE__;
        pageWindow.player.getManifest = () => ({ bvid, cid, p: 1 });
        history.pushState(null, "", "?p=2");
    }, { bvid: defaultMockBvid, cid: defaultMockCid });
    expect((await sendContentMessage<{ videoID: string }>({ message: "getVideoID" })).videoID)
        .toBe(`${defaultMockBvid}+${defaultMockCid}`);
    await page.evaluate((bvid) => {
        const pageWindow = window as unknown as {
            player: { getManifest: () => { bvid: string; cid: string; p: number } };
        };
        pageWindow.player.getManifest = () => ({ bvid, cid: "654321", p: 2 });
        document.querySelector("video").dispatchEvent(new Event("loadedmetadata"));
    }, defaultMockBvid);
    await expect.poll(async () => (await sendContentMessage<{ videoID: string }>({ message: "getVideoID" })).videoID)
        .toBe(`${defaultMockBvid}+654321`);
    await page.evaluate(({ bvid, cid }) => {
        const w = window as unknown as { player: { getManifest: () => { bvid: string; cid: string; p: number } } };
        w.player.getManifest = () => ({ bvid, cid, p: 1 });
        history.pushState(null, "", "?p=1");
        document.querySelector("video").dispatchEvent(new Event("loadedmetadata"));
    }, { bvid: defaultMockBvid, cid: defaultMockCid });
    await expect.poll(async () => (await sendContentMessage<{ videoID: string }>({ message: "getVideoID" })).videoID)
        .toBe(`${defaultMockBvid}+${defaultMockCid}`);
    await expect(page.locator("#bsbPlayerButtonContainer")).toHaveCount(1);
});

test("tracks consecutive video switches without replacing the player", async ({ extensionPage: page, sendContentMessage }) => {
    await routeMockBilibiliVideoPage(page);
    await page.goto(`https://www.bilibili.com/video/${defaultMockBvid}/`);
    await waitForBilibiliContentScript(page, sendContentMessage);
    for (const bvid of ["BV1cNYP6wEiB", "BV1inJc6jERA"]) {
        await page.evaluate(({ bvid, cid }) => {
            const w = window as unknown as {
                __INITIAL_STATE__: { bvid: string; cid: string };
                player: { getManifest: () => { bvid: string; cid: string; p: number } };
            };
            Object.assign(w.__INITIAL_STATE__, { bvid, cid });
            w.player.getManifest = () => ({ bvid, cid, p: 1 });
            history.pushState(null, "", `/video/${bvid}/`);
            document.querySelector("video").dispatchEvent(new Event("loadedmetadata"));
        }, { bvid, cid: defaultMockCid });
        await expect.poll(async () => (await sendContentMessage<{ videoID: string }>({ message: "getVideoID" })).videoID)
            .toBe(`${bvid}+${defaultMockCid}`);
        await expect(page.locator("#bsbPlayerButtonContainer")).toHaveCount(1);
    }
});

test("closing a video tab leaves the next video's controls usable", async ({
    extensionPage: page, extensionContext, sendContentMessage,
}) => {
    await routeMockBilibiliVideoPage(page);
    await page.goto(`https://www.bilibili.com/video/${defaultMockBvid}/`);
    await waitForBilibiliContentScript(page, sendContentMessage);
    const next = await extensionContext.newPage();
    await page.close();
    const bvid = "BV1cNYP6wEiB";
    await routeMockBilibiliVideoPage(next, { bvid });
    await next.goto(`https://www.bilibili.com/video/${bvid}/`);
    expect((await waitForBilibiliContentScript(next, sendContentMessage)).videoID).toBe(`${bvid}+${defaultMockCid}`);
    await expect(next.locator("#bsbPlayerButtonContainer")).toHaveCount(1);
});
