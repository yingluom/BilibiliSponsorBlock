const copy={
    "zh-CN":[
        "跳到正文","收录片段","社区提交者","上报跳过","节省分钟","统计暂时无法读取。",
        "安装","Firefox（桌面 140+ / Android 142+）","已通过 Mozilla 审核上架，一键安装并自动更新。",
        "添加至 Firefox","Microsoft Edge","桌面版可直接从 Chrome 商店安装；也可在发布页下载 Edge ZIP。",
        "安装至 Edge","Edge 离线 ZIP","其他平台与兼容性"
    ],
    "zh-TW":[
        "跳到正文","收錄片段","社群提交者","回報跳過","節省分鐘","暫時無法讀取統計。",
        "安裝","Firefox（桌面 140+ / Android 142+）","已通過 Mozilla 審核上架，一鍵安裝並自動更新。",
        "加到 Firefox","Microsoft Edge","桌面版可直接從 Chrome 商店安裝；亦可至發行頁下載 Edge ZIP。",
        "安裝至 Edge","Edge 離線 ZIP","其他平台與相容性"
    ],
    en:[
        "Skip to content","Indexed segments","Submitters","Reported skips","Minutes saved","Statistics are temporarily unavailable.",
        "Install","Firefox (Desktop 140+ / Android 142+)","Approved and live on Firefox Add-ons with automatic updates.",
        "Add to Firefox","Microsoft Edge","Install via Chrome Web Store on Desktop Edge, or download the Edge ZIP.",
        "Add to Edge","Edge offline ZIP","Compatibility details"
    ],
    ja:[
        "本文へ","収録区間","投稿者","スキップ報告","節約分数","統計を読み込めません。",
        "インストール","Firefox（デスクトップ 140+ / Android 142+）","Mozilla 審査済み・ストアからワンクリック導入と自動更新に対応。",
        "Firefox に追加","Microsoft Edge","デスクトップ版は Chrome ストアから導入可。Releases に Edge 用 ZIP もあります。",
        "Edge に追加","Edge 用 ZIP","互換性一覧"
    ],
};
const heroCopy={
    "zh-CN":{badge:"基于 SponsorBlock · 开源社区维护",h1:"跳过恰饭广告\n把时间还给视频",sub:"自动跳过 B 站视频里的赞助广告、片头片尾与三连提醒，支持倍速快进、按 UP 主设置固定片头片尾，也可一键撤销。"},
    "zh-TW":{badge:"基於 SponsorBlock · 開源社群維護",h1:"跳過贊助廣告\n把時間還給影片",sub:"自動跳過 B 站影片內的贊助、片頭片尾與三連提醒，支援倍速快轉、依 UP 主固定片頭片尾，也能一鍵復原。"},
    en:{badge:"Community-maintained · Based on SponsorBlock",h1:"Skip Sponsor Segments\nKeep What Matters",sub:"Skip sponsors, intros, outros, and reminders on Bilibili automatically—with fast-forward mode, per-uploader rules, and instant undo."},
    ja:{badge:"SponsorBlock ベース · コミュニティ保守",h1:"スポンサー区間をスキップ\n動画に集中できる",sub:"Bilibili のスポンサー・OP/ED・フォロー促しを自動でスキップ。倍速再生、投稿者別 OP/ED、ワンクリック取り消しに対応。"},
};
const demoCopy={
    "zh-CN":{replay:"重播演示",status:"已自动跳过赞助片段 · 省下 28 秒",toastPrefix:"赞助/恰饭",toastAction:"已跳过",undo:"取消跳过",segs:[["intro","片头 · 0:06","6","18","#00d4d4"],["sponsor","赞助/恰饭 · 0:24","24","52","#00d400"],["interaction","三连提醒 · 1:18","78","92","#cc00ff"],["outro","片尾 · 1:46","106","118","#3b82f6"]]},
    "zh-TW":{replay:"重播示範",status:"已自動跳過贊助片段 · 省下 28 秒",toastPrefix:"贊助/恰飯",toastAction:"已跳過",undo:"取消跳過",segs:[["intro","片頭 · 0:06","6","18","#00d4d4"],["sponsor","贊助/恰飯 · 0:24","24","52","#00d400"],["interaction","三連提醒 · 1:18","78","92","#cc00ff"],["outro","片尾 · 1:46","106","118","#3b82f6"]]},
    en:{replay:"Replay",status:"Skipped sponsor segment · saved 28s",toastPrefix:"Sponsor",toastAction:"Skipped",undo:"Unskip",segs:[["intro","Intro · 0:06","6","18","#00d4d4"],["sponsor","Sponsor · 0:24","24","52","#00d400"],["interaction","Interaction · 1:18","78","92","#cc00ff"],["outro","Outro · 1:46","106","118","#3b82f6"]]},
    ja:{replay:"再再生",status:"スポンサー区間をスキップ · 28秒節約",toastPrefix:"スポンサー",toastAction:"スキップ済み",undo:"取り消す",segs:[["intro","OP · 0:06","6","18","#00d4d4"],["sponsor","スポンサー · 0:24","24","52","#00d400"],["interaction","促し · 1:18","78","92","#cc00ff"],["outro","ED · 1:46","106","118","#3b82f6"]]},
};
const featCopy={
    "zh-CN":{title:"实用功能",sub:"没有多余噱头，只保留日常看视频真正用得上的功能。",items:[
        ["跳过或倍速快进","赞助、片头片尾、三连、预告等可按分类单独设成自动跳过、倍速快进或仅提示。"],
        ["按 UP 主定片头片尾","在弹窗里点一下就能为常看的 UP 主固定跳过片头/片尾，仅存本地不上报。"],
        ["搬运原片联动","识别简介里的 YouTube 原片链接并校验分 P 与时长，匹配后直接同步原站标注。"],
        ["批量节点与本机镜像","设置页支持多行或 .json 批量导入节点与测速；可用 scripts/local_mirror.py 在 NAS 自建只读库。"],
        ["误跳随时撤销","进度条直观标出各分类色块；跳过提示卡片按下 Enter 或点击即可一键退回片段开头。"],
        ["简洁隐私边界","查询仅发送 BV 号和分 P；本地 UP 主规则与断网 1 小时分 P 缓存不上报，可随时关闭统计。"]
    ]},
    "zh-TW":{title:"實用功能",sub:"沒有多餘噱頭，只保留日常看影片真正用得上的功能。",items:[
        ["跳過或倍速快轉","贊助、片頭片尾、三連、預告等可依分類單獨設為自動跳過、倍速快轉或僅提示。"],
        ["依 UP 主固定片頭片尾","於彈窗點一下即可為常看的 UP 主固定跳過片頭／片尾，僅存本機不上傳。"],
        ["轉載原片連動","識別簡介中的 YouTube 原片連結並核對分 P 與片長，相符後直接同步原站標記。"],
        ["批次節點與本機鏡像","設定頁支援多行或 .json 批次匯入節點與測速；可用 scripts/local_mirror.py 自建 NAS 唯讀庫。"],
        ["誤跳隨時復原","進度條清楚顯示各分類色塊；跳過提示卡按 Enter 或點擊即可一鍵退回片段開頭。"],
        ["清楚的隱私邊界","查詢僅傳 BV 與分 P；本機 UP 主規則與斷線 1 小時快取皆不上傳，統計可隨時關閉。"]
    ]},
    en:{title:"Built for Daily Viewing",sub:"No bloat—only practical controls for watching and contributing.",items:[
        ["Skip or Fast-Forward","Configure each category to auto-skip, speed through at custom rates, or mark on the timeline."],
        ["Per-Uploader Intro / Outro","Set fixed intro/outro skip seconds for any creator right in the popup, stored locally only."],
        ["Reupload Source Matching","Matches verified YouTube IDs in descriptions after checking part index and duration."],
        ["Batch Nodes & LAN Mirror","Import mirror lists or .json feeds, run latency tests, or self-host read-only via scripts/local_mirror.py."],
        ["One-Click Undo & Voting","Color-coded progress bar markers plus instant Enter / button unskip, voting, and bound trimming."],
        ["Minimal Privacy Footprint","Lookups send only BV ID and part; local rules and 1-hour fallback cache never leave your device."]
    ]},
    ja:{title:"実用重視の機能",sub:"余計な装飾を省き、日々の視聴に本当に必要な機能だけを揃えました。",items:[
        ["自動スキップ＆倍速","広告・OP/ED・フォロー促しなどを分類ごとにスキップ／倍速再生／表示のみから選択。"],
        ["投稿者別 OP/ED 設定","よく見る投稿者の固定 OP/ED 秒数をポップアップからワンクリック設定（端末内のみ保存）。"],
        ["転載動画の原典同期","概要欄の YouTube ID をパートと再生時間で検証し、元動画の区間をそのまま同期。"],
        ["一括ノード取込＆NAS ミラー",".json や複数 URL をまとめて取り込んで遅延計測；scripts/local_mirror.py で NAS 運用も可能。"],
        ["誤スキップ即時取消","再生バーに分類ごとの色を表示。通知から Enter またはクリックひとつで開始位置へ戻せます。"],
        ["明確なプライバシー境界","照会は BV とパートのみ送信。ローカルルールと 1 時間キャッシュは外部送信されません。"]
    ]},
};
const featIcons=[
    '<path d="M5 4l10 8-10 8V4zm14 1v14"/>',
    '<path d="M12 6v6l4 2"/><circle cx="12" cy="12" r="9"/>',
    '<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',
    '<rect x="2" y="3" width="20" height="8" rx="2"/><rect x="2" y="13" width="20" height="8" rx="2"/><circle cx="6" cy="7" r="1"/><circle cx="6" cy="17" r="1"/>',
    '<path d="M3 7v6h6"/><path d="M21 17a9 9 0 0 0-9-9 9 9 0 0 0-6 2.3L3 13"/>',
    '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
];
const hubCopy={
    "zh-CN":{title:"开放数据与在线工具",items:[["/c/","社区数据看板","查看总收录片段、提交者、跳过次数、7/14 天趋势与分类分布。"],["/s","贡献排行榜","按提交数、节省时间、好评与搬运绑定排序，并支持分类筛选。"],["/n/","在线节点测速","从当前网络实测官方节点、自定义节点或本机镜像的延迟。"],["/u/","服务状态检查","即时检测接口可用性与定时健康检查历史。"]]},
    "zh-TW":{title:"開放資料與線上工具",items:[["/zh-TW/c/","社群數據看板","查看累計片段、貢獻者、跳過次數與 7／14 天趨勢。"],["/s","貢獻排行榜","依提交數、節省時長、讚數與轉載綁定排序及篩選。"],["/zh-TW/n/","線上節點測速","從目前網路實測官方節點、自訂節點與本機鏡像延遲。"],["/zh-TW/u/","服務狀態檢查","即時檢查 API 可用性與排程監測紀錄。"]]},
    en:{title:"Open Data & Tools",items:[["/en/c/","Community Dashboard","Live totals for indexed segments, contributors, skips, and 7/14-day trends."],["/s","Leaderboard","Rankings by submissions, time saved, votes, skips, and linked reuploads."],["/en/n/","Node Speedtest","Measure lookup latency across official, mirror, and LAN nodes."],["/en/u/","Service Status","Live endpoint checks and scheduled health history."]]},
    ja:{title:"公開統計・オンラインツール",items:[["/ja/c/","統計ダッシュボード","累計区間数、投稿者、スキップ数、7日・14日推移を表示。"],["/s","貢献ランキング","投稿数・節約時間・高評価・転載連携数での並び替えに対応。"],["/ja/n/","ノード速度測定","公式・カスタム・LAN ミラーの応答速度をブラウザーで実測。"],["/ja/u/","稼働状況","API の疎通確認と定期監視履歴を確認できます。"]]},
};
const chromeStorePath="/ch";
const firefoxStorePath="/fx";

export function enhanceHome(html,locale,statsPath,title){
    const [skip,segments,authors,hits,minutes,error,install,firefoxTitle,firefoxBody,firefoxCta,edgeTitle,edgeBody,edgeCta,edgeZip,platforms]=copy[locale];
    const hc=heroCopy[locale];
    const dc=demoCopy[locale];
    const fc=featCopy[locale];
    const hb=hubCopy[locale];
    const choices={
        "zh-CN":["添加至 Chrome",firefoxCta,edgeCta,"查看支持环境"],
        "zh-TW":["加到 Chrome",firefoxCta,edgeCta,"查看支援環境"],
        en:["Add to Chrome",firefoxCta,edgeCta,"Check platforms"],
        ja:["Chrome に追加",firefoxCta,edgeCta,"対応環境を確認"],
    }[locale];
    const navWords={
        "zh-CN":["主导航","简体中文","服务状态","试播示例视频","节点测速"],
        "zh-TW":["主選單","繁體中文","服務狀態","試播範例影片","節點測速"],
        en:["Main navigation","English","Status","Try Demo","Speedtest"],
        ja:["メインナビゲーション","日本語","稼働状況","動画で試す","速度測定"],
    }[locale];
    const statusPath=locale==="zh-CN"?"/u/":"/"+locale+"/u/";
    const speedtestPath=locale==="zh-CN"?"/n/":"/"+locale+"/n/";
    const previewLabel={"zh-CN":"观看实际操作录屏 (MP4)","zh-TW":"觀看實際操作錄影 (MP4)",en:"Watch full screen recording (MP4)",ja:"操作録画を見る (MP4)"}[locale];
    const preview='<details class="demo-preview"><summary>'+previewLabel+'</summary><video controls playsinline preload="none" src="/demo.mp4"></video></details>';
    const playerShowcase=`<section class="player-showcase" id="player-demo" aria-label="Player demo">`+
      `<div class="player-chrome"><span class="chrome-dots" aria-hidden="true"><i></i><i></i><i></i></span><span>bilibili.com/video/BV1fVySYpEtH</span><button type="button" id="demo-replay">${dc.replay}</button></div>`+
      `<div class="player-stage">`+
        `<div class="player-stage-top"><span class="demo-status" id="demo-status">${dc.status}</span><div class="demo-toast" id="demo-toast"><strong id="demo-toast-cat">${dc.toastPrefix}</strong><span id="demo-toast-msg">${dc.toastAction}</span><button type="button" id="demo-undo" data-undo-label="${dc.undo}" data-redo-label="${dc.segs[1][1]}">${dc.undo}</button></div></div>`+
        `<div class="demo-timeline" id="demo-timeline" title="BV1fVySYpEtH · 02:00">${dc.segs.map(([id,label,s,e,c])=>`<span class="demo-seg" data-seg="${id}" data-start="${s}" data-end="${e}" data-label="${label}" data-color="${c}" style="left:${(Number(s)/120*100).toFixed(2)}%;width:${((Number(e)-Number(s))/120*100).toFixed(2)}%;background:${c}"></span>`).join("")}<span class="demo-playhead" id="demo-playhead" style="left:43.33%"></span></div>`+
        `<div class="player-stage-bottom"><span class="demo-time" id="demo-time">00:52 / 02:00</span><div class="demo-pills">${dc.segs.map(([id,label,s,e,c],idx)=>`<button type="button"${idx===1?' class="active"':''} data-seg="${id}" data-start="${s}" data-end="${e}" data-label="${label}" data-color="${c}"><i style="background:${c}"></i>${label}</button>`).join("")}</div></div>`+
      `</div>`+
      `<div class="player-stats" id="overview"><dl>${[segments,authors,hits,minutes].map(k=>'<div><dt>'+k+'</dt><dd>—</dd></div>').join("")}</dl><p role="status" hidden>${error}</p></div>`+
    `</section>`;
    const featSection=`<section id="features"><div class="sec-head"><h2>${fc.title}</h2><p>${fc.sub}</p></div><div class="features-grid">${fc.items.map(([h,p],i)=>`<article class="panel"><span class="feat-icon" aria-hidden="true"><svg viewBox="0 0 24 24">${featIcons[i]}</svg></span><h3>${h}</h3><p>${p}</p></article>`).join("")}</div></section>`;
    const hubSection=`<section id="community-hub"><div class="sec-head"><h2>${hb.title}</h2></div><div class="grid">${hb.items.map(([href,h,p])=>`<div class="panel"><h3>${h}</h3><p>${p}</p><a href="${href}">${h} →</a></div>`).join("")}</div></section>`;
    const firefoxPanel=`<div class="panel"><h3>${firefoxTitle}</h3><p>${firefoxBody}</p><a href="${firefoxStorePath}">${firefoxCta}</a></div>`;
    const edgePanel=`<div class="panel"><h3>${edgeTitle}</h3><p>${edgeBody}</p><p class="links"><a href="${chromeStorePath}">${edgeCta}</a><a href="/r">${edgeZip}</a></p></div>`;
    return html.replace(/<nav[^>]*>(<a class="brand".*?<\/a>)(.*?)<\/nav>/, (_,brand,languages) =>
        `<a class="skip" href="#main">${skip}</a><nav aria-label="${navWords[0]}">${brand}<a href="#install">${install}</a><a href="/${statsPath}/">${title}</a><a href="${speedtestPath}">${navWords[4]}</a><a href="${statusPath}">${navWords[2]}</a><details class="languages"><summary>${navWords[1]}</summary><div>${languages}</div></details><select id="theme"></select></nav>`)
      .replace('<main>','<main id="main" tabindex="-1">')
      .replace(/<section class="hero">[\s\S]*?<\/section>/, (hero)=>
        `<section class="hero"><small>${hc.badge}</small><h1>${hc.h1}</h1><p class="lead">${hc.sub}</p><div class="actions"><a class="download" id="browser-download" data-chrome="${choices[0]}" data-firefox="${choices[1]}" data-firefox-store="${firefoxStorePath}" data-edge="${choices[2]}" data-other="${choices[3]}" data-store="${chromeStorePath}" href="#install">${install}</a><a class="trial" href="/v">${navWords[3]}</a></div><div class="platform-pills"><span>Chrome / Edge</span><span>Firefox 140+ / Android</span><span>ZIP / NAS</span><span>GPL-3.0</span></div></section>${playerShowcase}`)
      .replace(/(<section id="install".*?<h3>Chrome<\/h3><p>.*?<\/p>)(<\/div>)/, `$1<a href="${chromeStorePath}">${choices[0]}</a>$2${firefoxPanel}${edgePanel}`)
      .replace(/(<section id="install"[^>]*>[\s\S]*?)(<\/section>)/,`$1<p class="install-note"><a href="/k">${platforms}</a></p>$2`)
      .replace(/<section id="demo">[\s\S]*?<\/section>/, (s)=>s.replace(/(<section id="demo"[^>]*><h2><a href="\/v">)[^<]+/, '$1'+navWords[3]).replace(/<\/section>/, preview+'</section>'))
      .replace(/<section id="features">[\s\S]*?<\/section>/, featSection + hubSection)
      .replace("</html>", '<script type="module" src="/home-controls.js"></script></html>');
}
