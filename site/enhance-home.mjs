const copy={
    "zh-CN":["跳到正文","收录片段","社区提交者","上报跳过","节省分钟","统计暂时无法读取。","安装指南","Firefox 桌面测试包","从发布页下载 Firefox ZIP，在 about:debugging 的「此 Firefox」中临时加载。关闭浏览器后需重新加载。","查看发布附件","其他平台与兼容性"],
    "zh-TW":["跳至正文","收錄片段","社群提交者","回報跳過","節省分鐘","暫時無法讀取統計。","安裝指南","Firefox 桌面測試包","從版本頁下載 Firefox ZIP，在 about:debugging 的「此 Firefox」中暫時載入。關閉瀏覽器後需重新載入。","版本附件","其他平台與相容性"],
    en:["Skip to content","Indexed segments","Submitters","Reported skips","Minutes saved","Statistics are temporarily unavailable.","Installation","Firefox desktop test build","Download the Firefox ZIP from the release. Load it temporarily under This Firefox in about:debugging. Closing Firefox removes the temporary extension.","Release downloads","Other platforms and compatibility"],
    ja:["本文へ","収録区間","投稿者","報告されたスキップ","節約した分数","統計を読み込めません。","インストール","Firefox デスクトップ版のテスト","リリースから Firefox ZIP を取得し、about:debugging の「この Firefox」で一時的に読み込みます。ブラウザー終了後は再読み込みが必要です。","リリースの添付ファイル","その他の環境と互換性"],
};
export function enhanceHome(html,locale,statsPath,title){
    const [skip,...rest]=copy[locale];
    const [segments,authors,hits,minutes,error,install,firefox,instructions,releases,platforms]=rest;
    const stats=`<section id="overview"><h2><a href="/${statsPath}/">${title}</a></h2><dl>${[segments,authors,hits,minutes].map(k=>'<div><dt>'+k+'</dt><dd>—</dd></div>').join('')}</dl><p role="status" hidden>${error}</p></section>`;
    const choices={
        "zh-CN":["添加至 Chrome","下载 Firefox 桌面测试包","查看此平台的支持状态"],
        "zh-TW":["加到 Chrome","下載 Firefox 桌面測試包","查看平台支援狀態"],
        en:["Add to Chrome","Download Firefox desktop test build","Check platform support"],
        ja:["Chrome に追加","Firefox デスクトップテスト版","対応環境を確認"],
    }[locale];
    const navWords={
        "zh-CN":["主导航","简体中文","服务状态","试播示例视频","节点测速"],
        "zh-TW":["主選單","繁體中文","服務狀態","試播範例影片","節點測速"],
        en:["Main navigation","English","Service status","Try a marked video","Speedtest"],
        ja:["メインナビゲーション","日本語","稼働状況","区間付き動画で試す","速度測定"],
    }[locale];
    const statusPath = locale === "zh-CN" ? "/u/" : "/" + locale + "/u/";
    const speedtestPath = locale === "zh-CN" ? "/n/" : "/" + locale + "/n/";
    const previewLabel={"zh-CN":"观看操作演示","zh-TW":"觀看操作示範",en:"Watch the extension in action",ja:"操作デモを見る"}[locale];
    const preview='<details class="demo-preview"><summary>'+previewLabel+'</summary><video controls playsinline preload="none" src="/demo.mp4"></video></details>';
    return html.replace(/<nav[^>]*>(<a class="brand".*?<\/a>)(.*?)<\/nav>/, (_,brand,languages) =>
        `<a class="skip" href="#main">${skip}</a><nav aria-label="${navWords[0]}">${brand}<a href="#install">${install}</a><a href="/${statsPath}/">${title}</a><a href="${speedtestPath}">${navWords[4]}</a><a href="${statusPath}">${navWords[2]}</a><details class="languages"><summary>${navWords[1]}</summary><div>${languages}</div></details><select id="theme"></select></nav>`)
      .replace('<main>','<main id="main" tabindex="-1">')
      .replace(/<a class="download" href="([^"]+)">[^<]+<\/a>/, (_,url) =>
        `<a class="download" id="browser-download" data-chrome="${choices[0]}" data-firefox="${choices[1]}" data-other="${choices[2]}" data-store="${url}" href="#install">${install}</a>`)
      .replace(/(<a class="trial"[^>]+>[^<]+<\/a>)<a href="\/s">[^<]+<\/a>/,'$1')
      .replace(/(<section id="install".*?<h3>Chrome<\/h3><p>.*?<\/p>)/, '$1<a href="https://chromewebstore.google.com/detail/jknlpoolafhfiiokeflifkdkdpngmbbe">'+choices[0]+'</a>')
      .replace(/(<section id="install"[^>]*>[\s\S]*?)(<\/section>)/,`$1<details><summary>${firefox}</summary><p>${instructions} <a href="/r">${releases}</a></p></details><a href="https://github.com/yingluom/BilibiliSponsorBlock/blob/community-maintained/COMPATIBILITY.md">${platforms}</a>$2`)
      .replace(/(<section id="demo"[^>]*><h2><a href="\/v">)[^<]+/, '$1'+navWords[3])
      .replace(/(<section id="demo"[^>]*>[\s\S]*?)(<\/section>)/,(_,content,end)=>content+preview+end)
      .replace('<section id="support">',stats+'<section id="support">')
      .replace(/<a href="\/u">[^<]+<\/a>/,'')
      .replace("</html>", '<script type="module" src="/home-controls.js"></script></html>');
}
