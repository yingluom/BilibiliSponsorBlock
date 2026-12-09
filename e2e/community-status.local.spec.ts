import {test,expect} from "./fixtures/extension";
import {writeSyncStorage} from "./support/extensionStorage";
import {routeMockBilibiliVideoPage,defaultMockBvid} from "./support/bilibiliPage";
import {waitForBilibiliContentScript} from "./support/submissionNotice";
import {openEmbeddedPopup} from "./support/popup";

for(const [status,expected] of [[200,"sponsor404"],[429,"segmentRateLimited"],[503,"segmentServiceUnavailable"]] as const){
    test("@local-server segment status "+status,async({extensionPage:page,extensionContext,extensionServiceWorker:worker,sendContentMessage})=>{
        const root="http://127.0.0.1:9891/community";
        await writeSyncStorage(worker,{autoHideInfoButton:false,serverPreferences:{migratedFrom:"0.16.0",primary:root,followOfficial:false,excludedIds:[],added:[]}});
        await extensionContext.route(root+"/api/segments?*",route=>route.fulfill({status,json:status===200?[]:{error:"fixture"},headers:{"access-control-allow-origin":"*"}}));
        await routeMockBilibiliVideoPage(page);
        await page.goto("https://www.bilibili.com/video/"+defaultMockBvid+"/");
        await waitForBilibiliContentScript(page,sendContentMessage);
        await expect.poll(async()=>{const r=await sendContentMessage<{status:number}>({message:"isInfoFound",updating:false});return r?.status;}).toBe(status===200?404:status);
        const popup=await openEmbeddedPopup(page);
        const text=await worker.evaluate(k=>chrome.i18n.getMessage(k),expected);
        await expect(popup.getByText(text,{exact:true})).toBeVisible();
    });
}

test("@local-server uses recent local markers only until the live service confirms they are gone", async ({
    extensionPage: page, extensionContext, extensionServiceWorker: worker, sendContentMessage,
}) => {
    const root = "http://127.0.0.1:9891/community";
    const marker = {
        UUID: "community-test-sponsor", videoID: defaultMockBvid,
        category: "sponsor", actionType: "skip", startTime: 45, endTime: 58,
    };
    let status = 200;
    let rows = [marker];
    await writeSyncStorage(worker, {
        autoHideInfoButton: false, enableCache: true,
        serverPreferences: { migratedFrom: "0.16.0", primary: root, followOfficial: false, excludedIds: [], added: [] },
    });
    await extensionContext.route(root + "/api/segments?*", route => route.fulfill({
        status, json: status === 200 ? rows : { error: "fixture" },
        headers: { "access-control-allow-origin": "*", "cache-control": "no-store" },
    }));
    await routeMockBilibiliVideoPage(page);
    const lookup = async (expected: number, found: boolean, cached = false) => {
        await page.goto("https://www.bilibili.com/video/" + defaultMockBvid + "/");
        await waitForBilibiliContentScript(page, sendContentMessage);
        await expect.poll(async () => {
            const response = await sendContentMessage<{ status: number; found: boolean; usingCachedSegments: boolean }>({
                message: "isInfoFound", updating: false,
            });
            return response && [response.status, response.found, Boolean(response.usingCachedSegments)];
        }).toEqual([expected, found, cached]);
    };

    await lookup(200, true);
    // Advance the service worker clock past the 5-minute fresh-cache window (still within the 1-hour fallback TTL).
    await worker.evaluate(() => {
        const originalNow = Date.now;
        (globalThis as { __origDateNow?: () => number }).__origDateNow = originalNow;
        Date.now = () => originalNow() + 6 * 60 * 1000;
    });
    try {
        status = 429;
        await lookup(429, true, true);
        let popup = await openEmbeddedPopup(page);
        await expect(popup.getByText(await worker.evaluate(() => chrome.i18n.getMessage("segmentCachedRateLimited")), { exact: true })).toBeVisible();
        status = 503;
        await lookup(503, true, true);
        popup = await openEmbeddedPopup(page);
        await expect(popup.getByText(await worker.evaluate(() => chrome.i18n.getMessage("segmentCachedUnavailable")), { exact: true })).toBeVisible();
        status = 200;
        rows = [];
        await lookup(404, false);
        status = 503;
        await lookup(503, false);
    } finally {
        await worker.evaluate(() => {
            const holder = globalThis as { __origDateNow?: () => number };
            if (holder.__origDateNow) {
                Date.now = holder.__origDateNow;
                delete holder.__origDateNow;
            }
        });
    }
});
