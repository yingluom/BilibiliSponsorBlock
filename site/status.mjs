import style from "./styles.mjs";

const text = {
    "zh-CN":["服务状态","首页","社区数据","检测历史","从你的浏览器检查社区服务。耗时包含网络往返。","服务就绪","视频标注查询","统计与分类汇总","重新检测","最近一次自动检测","检测中…","正常","异常","连接失败","项通过","尚无定时检测记录。","通过","未通过","进行中","上次触发已超过一小时","无法取得记录，请打开检测历史。","节点测速"],
    "zh-TW":["服務狀態","首頁","社群資料","檢測紀錄","從你的瀏覽器檢查社群服務。耗時包含網路往返。","服務就緒","影片標記查詢","統計與分類彙總","重新檢測","最近一次自動檢測","檢測中…","正常","異常","連線失敗","項通過","尚無排程檢測紀錄。","通過","未通過","進行中","上次觸發已超過一小時","無法取得紀錄，請開啟檢測紀錄。","節點測速"],
    en:["Service status","Home","Community data","Check history","These checks run in your browser. Times include the network round trip.","Service readiness","Video segment lookup","Statistics and categories","Check again","Latest scheduled check","Checking…","Healthy","Failed","Connection failed","checks passed","No scheduled check recorded yet.","Passed","Failed","In progress","Last triggered over an hour ago","History is unavailable. Open the check history for details.","Speedtest"],
    ja:["稼働状況","ホーム","コミュニティ統計","検査履歴","ブラウザーから各サービスを確認します。所要時間には通信の往復時間が含まれます。","サービスの応答","動画区間の取得","統計と分類の集計","再確認","直近の定期検査","確認中…","正常","異常","接続失敗","項目が正常","定期検査の記録はまだありません。","成功","失敗","実行中","前回の実行から1時間以上経過しています","記録を取得できません。検査履歴を確認してください。","速度測定"],
};
export function statusPage(locale) {
    const [title,home,stats,history,description,ready,segments,overview,refresh,scheduled,checking,healthy,failed,offline,passed,empty,success,failure,running,late,unavailable,speedtest] = text[locale];
    const root = locale==="zh-CN" ? "/" : "/"+locale+"/";
    return `<!doctype html><html lang="${locale}"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${title}</title><link rel="icon" href="/icon.png"><style>${style}</style>
<nav><a class="brand" href="${root}"><img src="/icon.png" alt="" width="30" height="30">${home}</a><a href="${root}c/">${stats}</a><a href="${root}n/">${speedtest}</a><a href="https://github.com/yingluom/BilibiliSponsorBlock/actions/workflows/service-health.yml">${history}</a><select id="theme"></select></nav>
<main class="service"><h1>${title}</h1><p>${description}</p>
<ul>${[["ready",ready],["segments",segments],["overview",overview]].map(([id,label])=>'<li>'+label+'<output id="'+id+'">—</output></li>').join('')}</ul>
<button type="button">${refresh}</button><p role="status" id="current" data-checking="${checking}" data-healthy="${healthy}" data-failed="${failed}" data-offline="${offline}" data-passed="${passed}"></p>
<h2>${scheduled}</h2><p id="scheduled" role="status" data-empty="${empty}" data-success="${success}" data-failure="${failure}" data-running="${running}" data-late="${late}" data-unavailable="${unavailable}">${checking}</p></main><script type="module" src="/service-status.js"></script></html>`;
}
