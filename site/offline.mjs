import fs from "node:fs";
import path from "node:path";
import { createHash } from "node:crypto";
import style from "./styles.mjs";

export const release = JSON.parse(fs.readFileSync(new URL("../src/config/snapshotRelease.json", import.meta.url)));
const archive = "/data/" + release.date + ".zip";
const source = "https://github.com/yingluom/BilibiliSponsorBlock/releases/tag/data-" + release.date;
const license = "https://creativecommons.org/licenses/by-nc-sa/4.0/";

// Only a verified release asset may enter the public hosting directory. Never crawl the input directory.
export function stageArchive(output, input) {
    if (fs.statSync(input).size !== release.bytes) throw Error("Unexpected archive size");
    const bytes = fs.readFileSync(input);
    if (createHash("sha256").update(bytes).digest("hex") !== release.sha256) throw Error("Unexpected archive SHA-256");
    fs.mkdirSync(path.join(output, "data"), { recursive: true });
    fs.writeFileSync(path.join(output, archive), bytes);
    fs.writeFileSync(path.join(output, "data/manifest.json"), JSON.stringify({
        ...release, archive, source, license, attribution: "BilibiliSponsorBlock / 小电视空降助手 & community contributors",
    }, null, 2) + "\n");
    fs.writeFileSync(path.join(output, "_headers"),
        "/data/*\n  Access-Control-Allow-Origin: *\n  X-Content-Type-Options: nosniff\n");
}

const labels = {
    "zh-CN": [
        "空降助手 · 社区版", "离线标注包", "服务中断或限流时，扩展可以从本机读取已有标注。视频仍需联网播放。",
        "条公开标注", "下载 ZIP", "备用下载", "在本机核对文件", "选择下载的 ZIP，文件不会上传。",
        "文件与发布版一致", "文件不匹配，请重新下载", "无法校验，请手动核对 SHA-256",
        "在扩展设置里搜索「离线」，选择「导入 ZIP / CSV」。已有自定义数据时，先导出备份。",
        "这是按日期保存的只读副本，不会自动同步新投稿。在线查询正常返回空列表时，以线上结果为准。",
        "来源与校验文件", "搭建只读服务", "节点测速", "上次发布的快照",
    ],
    "zh-TW": [
        "空降助手 · 社群版", "離線標記資料包", "服務中斷或限流時，可從本機讀取既有標記。影片仍需連線播放。",
        "筆公開標記", "下載 ZIP", "備用下載", "在本機核對檔案", "選擇下載的 ZIP，檔案不會上傳。",
        "檔案與發行版一致", "檔案不符，請重新下載", "無法驗證，請手動核對 SHA-256",
        "在擴充功能設定搜尋「離線」，選擇「匯入 ZIP / CSV」。若有自訂資料，請先匯出備份。",
        "此唯讀副本不會自動同步新投稿。線上查詢正常傳回空清單時，以線上結果為準。",
        "來源與校驗檔案", "架設唯讀服務", "節點測速", "已發行的快照",
    ],
    en: [
        "BilibiliSponsorBlock Community", "Offline snapshot", "Use local segments during outages and rate limits. Streaming video still requires a connection.",
        "public segments", "Download ZIP", "Alternate download", "Check your file", "Select the ZIP to verify it on this device. Nothing is uploaded.",
        "File matches the release", "File does not match. Download again.", "Check the SHA-256 manually.",
        "Search settings for “offline” and select “Import ZIP / CSV”. Export any existing custom data first.",
        "This read-only copy does not sync new submissions. A valid empty response from the live service takes precedence.",
        "Source and checksums", "Host a read-only server", "Test nodes", "Published snapshot",
    ],
    ja: [
        "空降助手 コミュニティ版", "オフライン区間データ", "障害やアクセス制限時に端末内の区間を使えます。動画の再生にはインターネット接続が必要です。",
        "件の公開区間", "ZIP を取得", "予備の配布先", "ファイルを検証", "取得した ZIP を選びます。ファイルは端末外に送信されません。",
        "公開版と一致しました", "不一致です。再度取得してください。", "SHA-256 を手動で確認してください。",
        "設定で「オフライン」を検索し、ZIP / CSV の取り込みを選びます。既存のデータは先に書き出してください。",
        "この読み取り専用データは自動更新されません。オンラインで正常に取得した空の結果を優先します。",
        "出典と検証用ファイル", "読み取り専用サーバーの構築", "速度測定", "公開済みのデータ",
    ],
};

export const offlineTitle = locale => labels[locale][1];
export function offlinePage(locale, withArchive) {
    const [name,title,lead,unit,download,backup,check,note,match,mismatch,manual,steps,policy,credits,mirror,speed,date] = labels[locale];
    const languages = {"zh-CN":"简体中文", "zh-TW":"繁體中文", en:"English", ja:"日本語"};
    const [importLabel, releaseLink, checking] = {
        "zh-CN": ["导入扩展", "前往发布页下载", "正在本机核对…"],
        "zh-TW": ["匯入擴充功能", "前往發行頁下載", "正在本機核對…"],
        en: ["Import into the extension", "Download from Releases", "Checking on this device…"],
        ja: ["拡張機能に取り込む", "配布ページから取得", "端末内で検証中…"],
    }[locale];
    const root = lang => lang === "zh-CN" ? "/" : "/" + lang + "/";
    const home = root(locale);
    const links = Object.entries(languages).map(([lang, label]) =>
        `<a href="${root(lang)}data/" hreflang="${lang}" lang="${lang}"${lang === locale ? ' aria-current="page"' : ''}>${label}</a>`
    ).join("");
    const primary = withArchive ? archive : source;
    return `<!doctype html><html lang="${locale}"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${title} · ${name}</title><link rel="icon" href="/icon.png"><style>${style}
body{max-width:63rem}
nav .brand{min-width:0;overflow-wrap:anywhere}
main{display:grid;grid-template-columns:minmax(0,1.15fr) minmax(0,1fr);gap:clamp(1.2rem,4vw,3.5rem);align-items:center;padding-block:clamp(1.5rem,6vw,4.5rem) 2rem}
.pack h1{font-size:clamp(1.9rem,4.6vw,3rem);margin:.45em 0 .35em}
.pack h2{font-size:1.18rem;margin:0}
.pack p{margin:.6rem 0;color:var(--muted)}
.pack .facts{display:flex;flex-wrap:wrap;align-items:baseline;gap:.15rem .55rem;margin:1rem 0;color:var(--ink);font-variant-numeric:tabular-nums}
.facts strong{font-weight:750;font-size:1.45rem}
.facts span{color:var(--muted);font-size:.92rem}
.actions .download{background:var(--brand);color:var(--brand-ink)}
.download svg{width:1rem;height:1rem;flex:none}
.verify{padding:clamp(1rem,3vw,1.6rem);border:1px solid var(--line);border-radius:12px;background:var(--card);box-shadow:var(--shadow)}
.verify input{display:block;width:100%;min-width:0;margin-top:1rem;color:var(--muted);font:inherit;font-size:.9rem;text-overflow:ellipsis}
.verify input::file-selector-button{background:var(--brand-soft);color:var(--brand);border:1px solid transparent;border-radius:6px;font:inherit;font-weight:600;cursor:pointer;margin-inline-end:.6rem;padding:.55rem .7rem}
.verify input::file-selector-button:hover{border-color:var(--brand)}
.verify output:not(:empty){display:block;font-weight:600;margin-top:.6rem}
.verify output[data-match="true"]{color:var(--brand)}
.verify output[data-match="false"]{color:var(--signal)}
.verify details{font-size:.85rem;margin-top:1rem;padding-top:.85rem;border-top:1px solid var(--line);color:var(--muted)}
.verify summary{cursor:pointer;width:fit-content;font-weight:600}
.verify code{display:block;margin-top:.55rem;overflow-wrap:anywhere;user-select:all;font:13px/1.6 var(--mono);color:var(--ink)}
.import-pack{grid-column:1/-1;padding:1.1rem 1.3rem;background:var(--surface);border-inline-start:3px solid var(--brand);border-radius:0 8px 8px 0}
.import-pack p:last-child{margin-bottom:0;font-size:.92rem}
footer p{flex-basis:100%;margin:.25rem 0;overflow-wrap:anywhere}
@media(max-width:760px){main{grid-template-columns:minmax(0,1fr)}.pack .actions a{padding-inline:.85rem}}
@media(max-width:380px){.actions a{justify-content:center;flex-basis:100%}.import-pack{padding:.85rem}nav .languages>div{left:50%;transform:translateX(-50%)}}
</style><nav><a class="brand" href="${home}"><img alt="" src="/icon.png" width="32" height="32">${name}</a><a href="${home}n/">${speed}</a>
<details class="languages"><summary>${languages[locale]}</summary><div>${links}</div></details><select id="theme"></select></nav>
<main class="pack">
<section><div class="eyebrow"><i aria-hidden="true"></i>${date} · <time datetime="${release.date}">${release.date}</time></div>
<h1>${title}</h1><p>${lead}</p>
<p class="facts"><strong>${release.rows.toLocaleString(locale)}</strong> ${unit}<span>ZIP · ${(release.bytes / 1048576).toFixed(1)} MiB</span></p>
<div class="actions"><a class="download" href="${primary}"${withArchive ? " download" : ""}><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4"/></svg>${withArchive ? download : releaseLink}</a>
${withArchive ? `<a id="alternative" class="trial" href="${source}">${backup}</a>` : ""}</div></section>
<section class="verify"><h2><label for="archive">${check}</label></h2><p id="privacy-note">${note}</p>
<input id="archive" type="file" accept=".zip" aria-describedby="privacy-note">
<output aria-live="polite" for="archive" id="result" data-checking="${checking}" data-ok="${match}" data-bad="${mismatch}" data-manual="${manual}"></output>
<details><summary>SHA-256</summary><code id="digest">${release.sha256}</code></details></section>
<section class="import-pack"><h2>${importLabel}</h2><p>${steps}</p><p>${policy}</p></section></main>
<footer><a href="${source}">${credits}</a> · <a href="/m/">${mirror}</a><p>BilibiliSponsorBlock / 小电视空降助手 &amp; community contributors · <a href="${license}">CC BY-NC-SA 4.0</a></p></footer>
<script type="module" src="/theme.js"></script>
<script type="module">
const mirror = document.getElementById("alternative");
const sites = ${JSON.stringify(release.origins)};
if (mirror && sites.includes(location.origin)) mirror.href = sites.find(site => site !== location.origin) + "${archive}";
const input = document.getElementById("archive"), result = document.getElementById("result");
let attempt = 0;
input.onchange = async () => {
    const current = ++attempt, file = input.files[0];
    result.textContent = "";
    delete result.dataset.match;
    if (!file) return;
    result.textContent = result.dataset.checking;
    try {
        const digest = file.size === ${release.bytes} && await crypto.subtle.digest("SHA-256", await file.arrayBuffer());
        const ok = !!digest && Array.from(new Uint8Array(digest), x => x.toString(16).padStart(2,"0")).join("") === document.getElementById("digest").textContent;
        if (current !== attempt) return;
        result.dataset.match = String(ok);
        result.textContent = ok ? result.dataset.ok : result.dataset.bad;
    } catch {
        if (current === attempt) {
            result.textContent = result.dataset.manual;
            document.querySelector(".verify details").open = true;
        }
    }
};
</script></html>`;
}
