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
