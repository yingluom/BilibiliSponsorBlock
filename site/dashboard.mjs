export const labels = {
    "zh-CN": ["社区数据","今日跳过","节省分钟","今日提交者","刷新","暂时无法读取，请稍后重试。","北京时间","贡献排行","历史标注","首页"],
    "zh-TW": ["社群數據","今日跳過","節省分鐘","今日提交者","重新整理","暫時無法讀取，請稍後再試。","北京時間","貢獻排行","歷史標註","首頁"],
    en: ["Community data","Skips today","Minutes saved","Submitters today","Refresh","Could not load data. Please try again.","Beijing time","Leaderboard","Historical segments","Home"],
    ja: ["コミュニティ統計","今日のスキップ","節約した分数","今日の投稿者","更新","読み込めませんでした。後でもう一度お試しください。","北京時間","貢献ランキング","過去の区間データ","ホーム"],
};

const sections = {
    "zh-CN":["全站累计","已收录片段","提交者","上报跳过","节省分钟","每日趋势","天","日期","提交片段","片段分类分布","统计自 2026-12-05 起，首日与今日为部分数据。— 表示尚未采集。分类按收录时记录，含已恢复的匿名标注。"],
    "zh-TW":["全站累計","已收錄片段","提交者","回報跳過","節省分鐘","每日趨勢","天","日期","提交片段","片段分類分布","統計自 2026-12-05 起，首日與今日為部分資料。— 表示尚未收集。分類按收錄時記錄，含已恢復的匿名標註。"],
    en:["All time","Indexed segments","Submitters","Reported skips","Minutes saved","Daily trend","days","Date","Submissions","Segment categories","Tracking began on 2026-12-05. The first day and today are partial. A dash means no collection. Categories reflect indexed records, including restored anonymous segments."],
    ja:["累計","収録区間","投稿者","報告されたスキップ","節約した分数","日別推移","日","日付","投稿区間","区間の分類","集計は2026-12-05から。初日と当日は一日分に満たず、未集計日は — で示します。分類は収録時点のもので、復元済みの匿名区間を含みます。"],
};

export function dashboard(locale) {
    const [title,skips,minutes,people,refresh,error,zone,rank,archive,home] = labels[locale];
    const [all,segments,authors,hits,saved,trend,days,date,submissions,categories,note] = sections[locale];
    const tableLabel={"zh-CN":"查看每日明细","zh-TW":"查看每日明細",en:"View daily figures",ja:"日別の数値を表示"}[locale];
    return `<!doctype html><html lang="${locale}"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${title}</title><link rel="icon" href="/icon.png"><style>
    :root{color-scheme:light dark;font:16px/1.55 system-ui,sans-serif}body{max-width:56rem;margin:auto;padding:clamp(1rem,5vw,4rem)}nav,dl{display:flex;flex-wrap:wrap;gap:1rem}dl div{flex:1 1 10rem;padding:1rem;border:1px solid GrayText;border-radius:.7rem}dd{margin:0;font-size:2rem;font-weight:650;font-variant-numeric:tabular-nums}button{font:inherit;padding:.35rem .9rem;cursor:pointer}a{color:LinkText}table{width:100%;border-collapse:collapse;font-variant-numeric:tabular-nums}th,td{text-align:end;padding:.4rem;border-bottom:1px solid GrayText}th:first-child,td:first-child{text-align:start}select{font:inherit}#categories li{display:grid;grid-template-columns:minmax(6em,1fr) 2fr auto;align-items:center;gap:.6rem}progress{width:100%;min-width:0}table{table-layout:fixed}th,td{overflow-wrap:anywhere}#categories li{grid-template-columns:minmax(0,1fr) minmax(0,1.2fr) auto}ul,#chart{padding:0}#chart li{display:grid;grid-template-columns:6.5em minmax(0,1fr) 4em;gap:.5em;align-items:center;font-variant-numeric:tabular-nums}#chart span:last-child{text-align:end}summary{cursor:pointer;padding:.65rem 0}#chart progress,#categories progress{accent-color:#16849b}#chart li,#categories li{padding:.25rem 0}select,button{border:1px solid GrayText;border-radius:.4rem;padding:.35rem .55rem}dt{font-size:.9rem}</style>
    <nav><a href="/${locale==='zh-CN'?'':locale+'/'}">${home}</a><a href="/s">${rank}</a><a href="/a">${archive}</a></nav><main><h1>${title}</h1><dl id="daily"><div><dt>${skips}</dt><dd>—</dd></div><div><dt>${minutes}</dt><dd>—</dd></div><div><dt>${people}</dt><dd>—</dd></div></dl><button type="button">${refresh}</button><p role="status" data-error="${error}" data-zone="${zone}"></p><h2>${all}</h2><dl id="totals">${[segments,authors,hits,saved].map(label=>'<div><dt>'+label+'</dt><dd>—</dd></div>').join('')}</dl>
    <h2>${trend}</h2><label><select id="range" aria-label="${trend}"><option value="7">7 ${days}</option><option value="14">14 ${days}</option></select></label>
    <select id="metric" aria-label="${trend} · ${title}"><option value="submissions">${submissions}</option><option value="skips">${hits}</option><option value="savedMs">${saved}</option><option value="contributors">${authors}</option></select>
    <ol id="chart"></ol><details><summary>${tableLabel}</summary><table><thead><tr>${[date,submissions,authors,hits,saved].map(h=>'<th scope="col">'+h+'</th>').join('')}</tr></thead><tbody></tbody></table></details>
    <h2>${categories}</h2><ul id="categories"></ul><p>${note}</p></main><script type="module" src="/community-stats.js"></script></html>`;
}
