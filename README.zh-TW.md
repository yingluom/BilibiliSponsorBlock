<p align="center">
  <img src="public/icons/IconSponsorBlocker256px.png" width="108" height="108" alt="空降助手 · 社群版" />
</p>

<h1 align="center">空降助手 · 社群版</h1>

<p align="center">
  觀看 B 站影片時，自動跳過觀眾共同標記的贊助工商、片頭片尾、互動提醒與離題閒聊。支援倍速快轉、靜音與一鍵復原。
</p>

<p align="center">
  <a href="https://chromewebstore.google.com/detail/jknlpoolafhfiiokeflifkdkdpngmbbe"><img src="https://img.shields.io/badge/Chrome%20商店-立即安裝-215e50?style=flat-square&logo=googlechrome&logoColor=white" alt="Chrome 商店" /></a>
  <a href="https://github.com/yingluom/BilibiliSponsorBlock/releases/latest"><img src="https://img.shields.io/github/v/release/yingluom/BilibiliSponsorBlock?style=flat-square&label=最新版本&color=316c60" alt="最新版本" /></a>
  <a href="https://github.com/yingluom/BilibiliSponsorBlock/actions/workflows/ci.yml"><img src="https://img.shields.io/github/actions/workflow/status/yingluom/BilibiliSponsorBlock/ci.yml?branch=community-maintained&style=flat-square&label=CI" alt="CI" /></a>
  <a href="LICENSE"><img src="https://img.shields.io/github/license/yingluom/BilibiliSponsorBlock?style=flat-square&label=授權" alt="GPL-3.0" /></a>
  <a href="https://t.me/bilibiliadskip"><img src="https://img.shields.io/badge/Telegram-@bilibiliadskip-2CA5E0?style=flat-square&logo=telegram&logoColor=white" alt="Telegram 頻道" /></a>
</p>

<p align="center">
  <a href="README.md">简体中文</a> · <b>繁體中文</b> · <a href="README.en.md">English</a> · <a href="README.ja.md">日本語</a>
</p>

<p align="center">
  <a href="https://yingluom.github.io/zh-TW/">專案官網</a> ·
  <a href="https://yingluom.github.io/v">試播範例影片</a> ·
  <a href="https://yingluom.github.io/zh-TW/c/">社群統計</a> ·
  <a href="https://yingluom.github.io/s">貢獻排行榜</a> ·
  <a href="https://yingluom.github.io/zh-TW/n/">節點測速</a> ·
  <a href="https://yingluom.github.io/zh-TW/u/">服務狀態</a> ·
  <a href="https://yingluom.github.io/f">回報問題</a>
</p>

---

## 1. 功能重點

- **精準跳過各類片段**：支援贊助／業配、無償自我推廣、互動提醒、片頭／片尾、精彩時刻、填補黑畫面與離題閒聊等分類，並在時間軸以對應顏色清楚標示。
- **彈性播放方式**：除了直接跳過，也能在設定中切換為「將跳過替換為倍速快轉」（如 `2×`、`3×`），或僅顯示手動跳過按鈕。
- **頻道白名單**：在播放器彈出視窗一鍵將喜歡的頻道加入白名單，不跳過其內容。
- **人人可提交與修正**：在播放器直接標記起迄時間並預覽送出；跳過通知中可直接投票或修正分類，亦支援將轉載影片綁定至 YouTube 原片標註。
- **多節點測速與離線快取**：內建本機瀏覽器測速、故障自動切換備援節點，以及 1 小時同分 P 本機快取回退；另支援在個人電腦或 NAS 自建唯讀鏡像。

---

## 2. 安裝與更新

| 安裝管道 | 首次安裝 | 日後更新 |
| --- | --- | --- |
| **[Chrome 線上應用程式商店][store]**（推薦） | 按「加到 Chrome」確認安裝，再重新整理已開啟的 B 站影片分頁。 | 新版上架後由 Chrome 自動更新。 |
| **[Chrome 離線 ZIP][chrome]** | 將 `Chrome-community-stats.zip` 解壓縮到**不會移動的固定資料夾**；前往 `chrome://extensions`，開啟「開發人員模式」，按「載入未封裝項目」並選取直接包含 `manifest.json` 的資料夾。 | 彈窗與設定頁會提示新版。下載新版 ZIP **覆蓋解壓至原資料夾**，再到 `chrome://extensions` 點擊原擴充功能卡片的「重新載入」並重新整理影片分頁。 |
| **[Firefox 桌面測試包][release]** | 下載 `Firefox-BilibiliSponsorBlock-Community-*.zip`，在桌面版 Firefox 140+ 開啟 `about:debugging#/runtime/this-firefox`，點選「暫時載入附加元件」並選擇該 ZIP。 | 重啟 Firefox 後需重新載入；商店審核進度以 AMO 後台為準。 |

> **小提醒**：
> - 手動更新 ZIP 時請**保留原資料夾並覆蓋**，切勿先移除擴充功能，才能完整保留設定、白名單與個人貢獻身分。
> - 若同時安裝商店版與 ZIP 版，請只啟用其中**一個**。
> - Edge、Safari 等平台支援狀態請見 [相容性說明](COMPATIBILITY.md)。

---

## 3. 一分鐘上手與操作預覽

1. **試播驗證**：安裝後開啟[試播範例影片][demo]（從 `0:47` 開始播放）。在預設規則下，播放至約 `0:51` 時會自動跳至約 `1:05`（同一贊助時段的重疊標記只顯示一條提示）。
2. **觀看操作錄影**：[線上觀看操作示範（MP4，約 10.4 MiB）](https://yingluom.github.io/demo.mp4) · [下載專案內原始影片](docs/media/demo.mp4)

### 播放器彈出視窗

<img src="docs/media/popup.png" alt="播放器彈出視窗顯示片段起迄時間、頻道白名單與設定按鈕" width="320">

點擊擴充功能圖示即可開啟彈窗：上方提供頻道白名單、總開關與設定入口；中間列出目前影片的社群片段（可投票、隱藏、單獨跳過、複製 ID）；下方顯示社群代號、提交數與貢獻日曆入口。

### 設定跳過規則

[![設定頁片段規則引擎，可依類別調整跳過方式與進度條顏色](docs/media/settings.png)](docs/media/settings.png)

前往「設定 → 行為 → 片段設定」，為各類別選擇處理方式與時間軸顏色；點開「類別說明」可查看範例，修改立即自動儲存。

### 常用操作速查

| 想做什麼 | 操作位置 |
| --- | --- |
| 調整跳過方式、倍速快轉或最短時長 | 擴充功能「設定 → 行為」或播放器彈窗 |
| 復原剛才的誤跳、檢視目前影片片段 | 跳過提示列、進度條標記或彈窗列表 |
| 提交新片段、投票或修正分類 | 播放器標記按鈕、跳過提示或彈窗 |
| 查看個人提交紀錄與貢獻熱力圖 | 彈窗「我的貢獻」圖示或設定頁連結 |
| 綁定轉載影片與 YouTube 原片 | 影片簡介旁的轉載綁定按鈕（核對唯一來源、分 P 與片長） |
| 切換介面語言（簡中 / 繁中 / English / 日本語） | 設定頁左側欄「擴充功能語言」 |

---

## 4. 節點測速與本機 / NAS 唯讀鏡像

- **線上節點測速**：前往[節點測速頁][speedtest]，於瀏覽器本機實測官方主站、本機鏡像與自訂節點的 `/api/ready` 及查詢延遲，支援一鍵複製最快節點或依延遲排序匯出 JSON。
- **擴充功能內建測速**：在「設定 → 其他 → 伺服器連線 → 本機線路測速」測試後，可直接點擊「設為首選」。
- **本機 / 區域網路 / NAS 唯讀服務**：下載[匿名標註快照][archive]後，於專案根目錄執行：
  ```sh
  python scripts/local_mirror.py "public-skip-segments-2026-11-22.zip"
  ```
  如需區域網路或 NAS 多裝置連線，請加上 `--host 0.0.0.0 --port 8765`，並在擴充功能首選伺服器填入 `http://<NAS區域網路IP>:8765/readonly`。詳細說明請參閱 [本機鏡像文件](docs/local-mirror.md)。

---

## 5. 社群統計、排行榜與頻道

- **[社群統計看板][stats-site]**：查看全站累計片段、提交者、回報跳過與節省分鐘數，支援 7／14 天趨勢圖與分類占比。
- **[貢獻排行榜][stats]**：支援依提交數、節省時間、獲讚數、跳過數與綁定轉載數排序及依分類篩選。
- **[服務狀態頁][status]**：從目前網路即時檢查服務可用性與定期監測歷史。
- **[Telegram 頻道](https://t.me/bilibiliadskip)**：接收版本發行與維護公告。

---

## 6. 常見問題排查

- **覆蓋 ZIP 並重新載入後仍是舊版？** 請開啟 `chrome://extensions` 中該擴充功能的「詳細資訊」，確認實際載入資料夾路徑與解壓目標完全一致（且直接含有 `manifest.json`）。
- **更換裝置如何保留社群身分與設定？** 在「設定 → 備份／復原」匯出主設定檔（`BilibiliSponsorBlockConfig_*.json`，已自動包含你的社群身分與暱稱）；如需一併遷移未提交草稿，可同時匯出「其他資料」。於新裝置匯入即可保留「我的貢獻」與排行榜歸屬。
- **試播正常但其他影片沒跳過？** 確認總開關開啟、對應分類設為自動跳過、頻道未在白名單；若試播正常，通常表示該影片或分 P 尚無社群標註。
- **暫時斷線或限流怎麼辦？** 擴充功能預設啟用 1 小時本機分 P 快取回退，可在「設定 → 其他」管理或關閉快取。
- **隱私與資料授權**：查詢僅傳送 BV 與分 P；提交與投票使用本機隨機產生的社群識別碼摘要；歷史匿名片段僅包含 `BV / CID / 起迄秒數 / category`，依 CC BY-NC-SA 4.0 授權提供，不遷移舊用戶個資。詳見[隱私說明][privacy]。

回報問題請附上**瀏覽器與擴充功能版本、BV 號與分 P、重現步驟**（勿附上 Cookie 或權杖）：[回報 Issue][issues]。

---

## 7. 從原始碼建置與授權

需 **Node.js 20+**：

```sh
npm ci
npm run build:chrome   # 建置產物位於 dist/
npm test               # 建置並執行 Jest 單元測試
npm run lint           # ESLint 檢查
```

發行附件包含 Chrome、Edge、Firefox 套件、對應原始碼與 `SHA256SUMS.txt`：[Releases][release]。用戶端（GPL-3.0）、後端（[worker/](worker/)）及官網（[site/](site/)）原始碼皆可檢視。

本版由獨立社群維護，沿用 [hanydd/BilibiliSponsorBlock](https://github.com/hanydd/BilibiliSponsorBlock) 與 [SponsorBlock](https://github.com/ajayyy/SponsorBlock) 的開源成果。

[GPL-3.0 授權](LICENSE) · [後端授權](worker/LICENSE) · [資料來源與授權](https://yingluom.github.io/l) · [維護清單](ROADMAP.md) · [相容性說明](COMPATIBILITY.md)

[store]: https://chromewebstore.google.com/detail/jknlpoolafhfiiokeflifkdkdpngmbbe
[release]: https://yingluom.github.io/r
[chrome]: https://yingluom.github.io/d
[demo]: https://yingluom.github.io/v
[stats]: https://yingluom.github.io/s
[stats-site]: https://yingluom.github.io/zh-TW/c/
[site]: https://yingluom.github.io/zh-TW/
[status]: https://yingluom.github.io/zh-TW/u/
[speedtest]: https://yingluom.github.io/zh-TW/n/
[issues]: https://yingluom.github.io/f
[archive]: https://yingluom.github.io/a/
[privacy]: https://yingluom.github.io/zh-TW/privacy/
