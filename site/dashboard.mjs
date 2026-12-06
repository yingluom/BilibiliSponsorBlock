export const labels = {
    "zh-CN": ["社区数据","今日跳过","节省分钟","今日提交者","刷新","暂时无法读取，请稍后重试。","北京时间","贡献排行","历史标注","首页"],
    "zh-TW": ["社群數據","今日跳過","節省分鐘","今日提交者","重新整理","暫時無法讀取，請稍後再試。","北京時間","貢獻排行","歷史標註","首頁"],
    en: ["Community data","Skips today","Minutes saved","Submitters today","Refresh","Could not load data. Please try again.","Beijing time","Leaderboard","Historical segments","Home"],
    ja: ["コミュニティ統計","今日のスキップ","節約した分数","今日の投稿者","更新","読み込めませんでした。後でもう一度お試しください。","北京時間","貢献ランキング","過去の区間データ","ホーム"],
};

export function dashboard(locale) {
    const [title,skips,minutes,people,refresh,error,zone,rank,archive,home] = labels[locale];
    return `<!doctype html><html lang="${locale}"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${title}</title><link rel="icon" href="/icon.png"><style>
    :root{color-scheme:light dark;font:16px/1.55 system-ui,sans-serif}body{max-width:56rem;margin:auto;padding:clamp(1rem,5vw,4rem)}nav,dl{display:flex;flex-wrap:wrap;gap:1rem}dl div{flex:1 1 10rem;padding:1rem;border:1px solid GrayText;border-radius:.7rem}dd{margin:0;font-size:2rem;font-weight:650;font-variant-numeric:tabular-nums}button{font:inherit;padding:.35rem .9rem;cursor:pointer}a{color:LinkText}</style>
    <nav><a href="/${locale==='zh-CN'?'':locale+'/'}">${home}</a><a href="/s">${rank}</a><a href="/a">${archive}</a></nav><main><h1>${title}</h1><dl><div><dt>${skips}</dt><dd>—</dd></div><div><dt>${minutes}</dt><dd>—</dd></div><div><dt>${people}</dt><dd>—</dd></div></dl><button type="button">${refresh}</button><p role="status" data-error="${error}" data-zone="${zone}"></p></main><script type="module" src="/community-stats.js"></script></html>`;
}
