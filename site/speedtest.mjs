import style from "./styles.mjs";

const copy = {
    "zh-CN": [
        "节点测速", "首页", "社区数据", "服务状态", "贡献排行",
        "从你的浏览器直连各节点测试 /api/ready 与真实片段查询耗时，测速结果仅在本机显示。",
        "开始测速", "复制最快节点", "复制排序 JSON", "恢复默认节点",
        "添加自定义或镜像节点（如 http://127.0.0.1:8765/readonly 或 https://...）", "添加并测速",
        "节点", "类型", "就绪", "查询", "状态", "操作",
        "官方主站", "本机 / NAS 镜像", "自定义节点",
        "测速中…", "最快推荐", "可用", "未就绪 / 不可达", "复制地址", "已复制", "移除",
        "复制的 JSON 已按查询延迟由低到高排序，可直接用于自建或第三方客户端。"
    ],
    "zh-TW": [
        "節點測速", "首頁", "社群資料", "服務狀態", "貢獻排行",
        "從你的瀏覽器直連各節點測試 /api/ready 與真實片段查詢耗時，測速結果僅在本機顯示。",
        "開始測速", "複製最快節點", "複製排序 JSON", "恢復預設節點",
        "新增自訂或鏡像節點（如 http://127.0.0.1:8765/readonly 或 https://...）", "新增並測速",
        "節點", "類型", "就緒", "查詢", "狀態", "操作",
        "官方主站", "本機 / NAS 鏡像", "自訂節點",
        "測速中…", "最快推薦", "可用", "未就緒 / 無法連線", "複製網址", "已複製", "移除",
        "複製的 JSON 已依查詢延遲由低到高排序，可直接用於自建或第三方用戶端。"
    ],
    en: [
        "Node speedtest", "Home", "Community data", "Service status", "Leaderboard",
        "Measures /api/ready and segment lookup latency directly from your browser. Only your browser sees the test results.",
        "Run speedtest", "Copy fastest URL", "Copy sorted JSON", "Reset list",
        "Add custom or mirror URL (e.g. http://127.0.0.1:8765/readonly or https://...)", "Add & test",
        "Node", "Role", "Ready", "Lookup", "Status", "Action",
        "Official primary", "Local / NAS mirror", "Custom node",
        "Testing…", "Fastest", "Available", "Unreachable", "Copy URL", "Copied", "Remove",
        "Copied JSON is sorted by lookup latency from fastest to slowest for custom clients."
    ],
    ja: [
        "ノード速度測定", "ホーム", "コミュニティ統計", "稼働状況", "貢献ランキング",
        "ブラウザーから直接 /api/ready と区間検索の応答時間を計測します。結果は端末内のみに留まり、送信されません。",
        "計測開始", "最速ノードをコピー", "並び替え済み JSON をコピー", "初期リストに戻す",
        "カスタムまたはミラー URL を追加（例: http://127.0.0.1:8765/readonly）", "追加して計測",
        "ノード", "種別", "応答", "検索", "状態", "操作",
        "公式メイン", "ローカル / NAS ミラー", "カスタム",
        "計測中…", "最速推奨", "利用可能", "到達不可", "URL をコピー", "コピー済み", "削除",
        "コピーした JSON は検索レイテンシ順に並んでおり、各種クライアントで利用できます。"
    ]
};

export function speedtestPage(locale, offlineTitle) {
    const [
        title, home, stats, status, rank,
        description,
        runBtn, copyFastestBtn, copyJsonBtn, resetBtn,
        placeholder, addBtn,
        colNode, colRole, colReady, colLookup, colStatus, colAction,
        rolePrimary, roleMirror, roleCustom,
        testing, fastest, ok, offline, copyUrl, copied, removeLabel,
        jsonHint
    ] = copy[locale];
    const [includeLocal, invalid] = {
        "zh-CN":["同时测试本机镜像（127.0.0.1）","请使用 HTTPS，或本机与局域网的 HTTP 地址。请去掉帐号、参数和锚点。"],
        "zh-TW":["同時測試本機鏡像（127.0.0.1）","請使用 HTTPS，或本機與區域網路的 HTTP 位址。請移除帳號、參數和錨點。"],
        en:["Include local mirror (127.0.0.1)","Use HTTPS, or HTTP on localhost or your LAN. Omit credentials, query parameters and fragments."],
        ja:["ローカルミラー（127.0.0.1）も測定","HTTPS、または端末内・LAN の HTTP アドレスを使用し、認証情報、クエリ、フラグメントは除いてください。"],
    }[locale];
    const lifetime = {
        "zh-CN": "测速结果保留 5 分钟。",
        "zh-TW": "測速結果保留 5 分鐘。",
        en: "Results expire after 5 minutes.",
        ja: "測定結果は5分間有効です。",
    }[locale];
    const manualCopy = {
        "zh-CN": "自动复制失败，请复制下方内容。",
        "zh-TW": "自動複製失敗，請複製下方內容。",
        en: "Copy the selected text below.",
        ja: "下の選択済みテキストをコピーしてください。",
    }[locale];
    const root = locale === "zh-CN" ? "/" : "/" + locale + "/";
    const [remember, privacy, stored, notTested, retry, storageError, all] = {
        "zh-CN": ["在此浏览器记住新地址", "打开页面只测主站。添加地址或勾选本机镜像时只测该节点。已保存的地址须手动测速。", "已保存", "未测速", "单独测速", "浏览器无法更新已保存的地址，本次更改仅在当前页面有效。", "测试全部节点"],
        "zh-TW": ["在此瀏覽器記住新網址", "開啟網頁只測主站。新增網址或勾選本機鏡像時只測該節點。已儲存的網址須手動測速。", "已儲存", "未測速", "單獨測速", "瀏覽器無法更新已儲存的網址，本次變更僅適用於目前頁面。", "測試所有節點"],
        en: ["Remember new URL in this browser", "Only the primary server is tested on load. Adding a URL or selecting the local mirror tests that node alone. Saved URLs are tested on request.", "Saved", "Not tested", "Test node", "The browser could not update saved URLs. Changes apply to this page only.", "Test all nodes"],
        ja: ["新しい URL をこのブラウザーに保存", "最初はメインサーバーのみ測定します。URL の追加やローカルミラーの選択時はそのノードのみ測定します。保存済みの URL は手動で測定してください。", "保存済み", "未測定", "個別に測定", "ブラウザーに保存した URL を更新できません。変更はこのページでのみ有効です。", "すべてのノードを測定"],
    }[locale];
    return `<!doctype html><html lang="${locale}"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${title}</title><link rel="icon" href="/icon.png"><style>${style}
.speedtest-main{max-width:60rem}
.speedtest-controls,.speedtest-add{display:flex;flex-wrap:wrap;gap:.6rem;margin:1rem 0;align-items:center}
.speedtest-controls button{font-weight:600}
#runSpeedtest,#addNodeForm button{background:var(--brand);color:var(--brand-ink);border-color:transparent;font-weight:650}
#runSpeedtest:hover:not(:disabled),#addNodeForm button:hover:not(:disabled){opacity:.9}
button:disabled{opacity:.5;cursor:not-allowed}
.speedtest-add input[type=url]{flex:1 1 18rem;min-width:0;padding:.48rem .75rem;border:1px solid var(--line);border-radius:.6rem;background:var(--surface);color:var(--ink);font:inherit}
.speedtest-add label{flex-basis:100%}
.speedtest-main label{cursor:pointer}
.speedtest-main input[type=checkbox]{accent-color:var(--brand)}
.speedtest-note,.saved-node{display:block;color:var(--muted);font-size:.86rem}
#storage-warning{color:var(--signal)}
#speedtestStatus textarea{display:block;max-width:100%;width:100%;min-height:6rem}
#speedtestStatus{overflow-wrap:anywhere;min-height:1.5em;font-size:.92rem;color:var(--muted)}
.speedtest-card{background:var(--surface);border:1px solid var(--line);border-radius:1rem;overflow-x:auto;box-shadow:var(--shadow)}
.speedtest-table{width:100%;border-collapse:collapse;font-variant-numeric:tabular-nums}
.speedtest-table th,.speedtest-table td{padding:.8rem 1rem;border-bottom:1px solid var(--line);text-align:start;vertical-align:middle}
.speedtest-table th{font-size:.86rem;font-weight:650;color:var(--muted);background:color-mix(in srgb,var(--soft) 55%,var(--surface));white-space:nowrap}
.speedtest-table td:nth-child(2),.speedtest-table td:nth-child(3),.speedtest-table td:nth-child(4),.speedtest-table td:nth-child(5),.speedtest-table td:nth-child(6){white-space:nowrap}
.speedtest-table td:first-child code{font-family:ui-monospace,SFMono-Regular,Consolas,monospace;font-size:.88rem;word-break:break-all}
.speedtest-table summary{cursor:pointer}
.speedtest-table details[open] summary{margin-bottom:.4rem}
.speedtest-table tr:last-child td{border-bottom:none}
.speedtest-table tr[data-fastest="true"]{background:color-mix(in srgb,var(--hero) 48%,var(--surface))}
.latency-cell{display:inline-flex;align-items:center;gap:.5rem}
.latency-meter{display:inline-block;width:3.2rem;height:.38rem;border-radius:999px;background:var(--soft);overflow:hidden}
.latency-meter>i{display:block;height:100%;border-radius:999px;background:var(--brand)}
.latency-meter[data-tier="mid"]>i{background:#c58a1c}
.latency-meter[data-tier="slow"]>i{background:#c23b43}
.speedtest-badge{display:inline-flex;align-items:center;gap:.32rem;padding:.2rem .65rem;border-radius:999px;font-size:.82rem;font-weight:650;border:1px solid var(--line);white-space:nowrap}
.speedtest-badge[data-state="fastest"]{background:var(--brand);color:var(--brand-ink);border-color:transparent}
.speedtest-badge[data-state="ok"]{color:var(--brand);border-color:var(--brand);background:color-mix(in srgb,var(--brand) 10%,var(--surface))}
.speedtest-badge[data-state="offline"]{color:var(--muted);background:var(--soft)}
.speedtest-actions{display:flex;flex-wrap:wrap;gap:.45rem}
.speedtest-actions button{padding:.32rem .7rem;font-size:.85rem;white-space:nowrap}
@media(max-width:680px){.speedtest-table thead{display:none}.speedtest-table tr{display:grid;gap:.25rem;padding:.75rem .25rem;border-bottom:1px solid var(--line)}.speedtest-table tr:last-child{border-bottom:none}.speedtest-table td{border-bottom:none;padding:.18rem .8rem;white-space:normal}}
@media(max-width:680px){
    .speedtest-table,.speedtest-table tbody{display:block}
    .speedtest-table tr{grid-template-columns:minmax(0,1fr)}
    .speedtest-table td:not(:first-child):not(:last-child){display:flex;align-items:center;justify-content:space-between;gap:.5rem;white-space:normal;flex-wrap:wrap}
    .speedtest-table td:not(:first-child):not(:last-child)::before{content:attr(data-label);font-size:.86rem;color:var(--muted)}
    .speedtest-actions{flex-wrap:wrap}
    .speedtest-badge{white-space:normal}
}
</style>
<nav><a class="brand" href="${root}"><img src="/icon.png" alt="" width="30" height="30">${home}</a><a href="${root}c/">${stats}</a><a href="${root}u/">${status}</a><a href="/s">${rank}</a><select id="theme"></select></nav>
<main class="service speedtest-main"><h1>${title}</h1><p>${description}</p>
<div class="speedtest-controls">
<button type="button" id="runSpeedtest" data-single="${runBtn}" data-all="${all}">${runBtn}</button>
<button type="button" id="copyFastest" disabled>${copyFastestBtn}</button>
<button type="button" id="copyJson" disabled>${copyJsonBtn}</button>
<button type="button" id="resetNodes">${resetBtn}</button>
</div>
<label><input id="includeLocal" autocomplete="off" type="checkbox"> ${includeLocal}</label>
<p id="node-privacy" class="speedtest-note">${privacy} ${lifetime}</p>
<form class="speedtest-add" id="addNodeForm" autocomplete="off">
<input id="customNodeUrl" data-invalid="${invalid}" type="url" placeholder="${placeholder}" aria-label="${placeholder}" aria-describedby="node-privacy" required><button type="submit">${addBtn}</button>
<label><input type="checkbox" id="rememberNode" autocomplete="off"> ${remember}</label>
</form>
<p id="storage-warning" role="status" hidden>${storageError}</p>
<p role="status" id="speedtestStatus" data-manual-copy="${manualCopy}" data-testing="${testing}" data-copied="${copied}" data-json-hint="${jsonHint}"></p>
<div class="speedtest-card"><table class="speedtest-table" data-role-primary="${rolePrimary}" data-role-mirror="${roleMirror}" data-role-custom="${roleCustom}" data-fastest="${fastest}" data-ok="${ok}" data-offline="${offline}" data-copy="${copyUrl}" data-copied="${copied}" data-remove="${removeLabel}" data-retry="${retry}" data-stored="${stored}" data-waiting="${notTested}">
<thead><tr><th>${colNode}</th><th>${colRole}</th><th>${colReady}</th><th>${colLookup}</th><th>${colStatus}</th><th>${colAction}</th></tr></thead>
<tbody id="speedtestBody"></tbody>
</table></div>
${offlineTitle ? `<p><a href="${root}data/">${offlineTitle} →</a></p>` : ""}
</main><script type="module" src="/speedtest.js"></script></html>`;
}
