<p align="center">
  <a href="https://yingluom.github.io/zh-TW/#install" title="安裝擴充功能"><img src="public/icons/IconSponsorBlocker256px.png" width="72" height="72" alt="空降助手 · 社群版" /></a>
</p>

<h1 align="center">空降助手 · 社群版</h1>

<p align="center">
  在 Bilibili 自動跳過社群標記的贊助口播、片頭片尾與三連提醒。<br />也可以倍速看完、按 <kbd>Enter</kbd> 復原，或只為某位 UP 主設定固定片頭。
</p>

<p align="center">
  <a href="https://chromewebstore.google.com/detail/jknlpoolafhfiiokeflifkdkdpngmbbe" title="加到 Chrome"><img src="docs/media/chrome.png" width="24" height="24" align="middle" alt="" />&nbsp;<b>Chrome</b></a>&ensp;
  <a href="https://microsoftedge.microsoft.com/addons/detail/pchlimppjijogdbbpchdecmjkkhedlpb" title="加到 Edge"><img src="docs/media/edge.png" width="24" height="24" align="middle" alt="" />&nbsp;<b>Edge</b></a>&ensp;
  <a href="https://addons.mozilla.org/firefox/addon/bilibilisponsorblock-community/" title="加到 Firefox"><img src="docs/media/firefox.png" width="24" height="24" align="middle" alt="" />&nbsp;<b>Firefox</b></a>
</p>

<p align="center">
  <a href="docs/media/skip-notice.png"><img src="docs/media/skip-notice.png" alt="播放器跳過提示列" width="420" /></a>
</p>

<p align="center">
  <b><a href="https://yingluom.github.io/demo.mp4">▶ 觀看操作錄影</a></b> ·
  <a href="#1-安裝">安裝擴充功能</a> ·
  <a href="https://yingluom.github.io/zh-TW/">官網</a> ·
  <a href="#5-參與貢獻">參與貢獻</a> ·
  <a href="https://bsbc.pages.dev/f">回報問題</a>
</p>

<p align="center">
  <a href="README.md">简体中文</a> · <b>繁體中文</b> · <a href="README.en.md">English</a> · <a href="README.ja.md">日本語</a>
</p>

## 1. 安裝

| 瀏覽器 | 商店安裝 · 自動更新 | 手動安裝（桌面版） |
| --- | --- | --- |
| **Chrome** | [**加到 Chrome**][ch] | [Chrome ZIP][chrome] |
| **Edge** | [**加到 Edge**][edge] | [Edge ZIP][edgezip] |
| **Firefox** | [**加到 Firefox**][fx] | 建議使用商店版，GitHub ZIP 僅供測試 |

[版本、原始碼與校驗檔](https://yingluom.github.io/r/) · [舊版備份與移轉](#還原社群身分與跳過紀錄) · [隱私權說明][privacy]

- **商店版**　各商店的審核進度不同。對應版本上架後，瀏覽器會自動更新。GitHub 發布新版本不會直接更新商店版。Firefox 需桌面版 140+ 或 Android 142+。
- **首次安裝 ZIP**　從上表或[本專案的發行頁][release]下載，依 `SHA256SUMS.txt` 核對檔案。解壓縮到固定資料夾，在 `chrome://extensions` 或 `edge://extensions` 開啟開發人員模式，載入含有 `manifest.json` 的資料夾。
- **更新 ZIP**　先備份，保留原擴充功能。下載與原安裝套件相符的 ZIP，解壓縮並覆蓋原資料夾，按「重新載入」並重新整理影片頁面。每天或每週檢查只會提供下載連結，也可關閉提醒。

**在 Edge 看到 Chrome 連結？** 從 Chrome 線上應用程式商店安裝的版本仍由該商店更新。使用 [1.0.7.3][previous] 的 Edge ZIP 時，請手動選 [Edge ZIP][edgezip]。從 1.0.8 起，Edge 商店版連到 Microsoft Edge 附加元件，Edge ZIP 在「檢查更新」中只提供 Edge 套件。

行動裝置可參考獨立維護的 [yzhao-iop/PiliPlus](https://github.com/yzhao-iop/PiliPlus)，此用戶端已支援社群介面。

---

## 2. 介面與功能

### 1.0.8 更新重點

- **切換影片**　切換合輯或分 P 後重新查詢片段。修正國際版配置隱藏側欄的問題。側欄載入逾時可重試、關閉，或從瀏覽器工具列開啟。
- **轉載影片**　簡介中只有一個 YouTube 來源時，按「從簡介填入」。核對來源與分 P 後再提交，填入本身不會公開關聯。綁定後可手動重新整理片段。
- **標記與設定**　提交選單可離線查閱 12 類標記說明，返回後保留草稿。設定頁支援本機搜尋，用 ↑ ↓ 選擇、Enter 跳轉、Esc 關閉。修正 Firefox 貢獻授權按鈕無反應的問題。
- **備份與離線資料**　社群身分和個人跳過紀錄可分開還原。匯入離線標記時會顯示移除的重複筆數，若格式錯誤會指出第一個有問題的行號並保留原資料。

<p>
  <a href="https://yingluom.github.io/zh-TW/c/">社群數據</a> ·
  <a href="https://bsbc.pages.dev/s">貢獻排行</a> ·
  <a href="https://yingluom.github.io/zh-TW/n/">節點測速</a> ·
  <a href="https://yingluom.github.io/zh-TW/u/">服務狀態</a>
</p>

安裝後開啟[試播影片][demo]。從 `0:47` 開始播放，使用預設設定時約 `0:51` 會跳至 `1:05`。想回看剛才的內容，趁提示列還在時按 `Enter`。也可查看[儲存庫中的錄影](docs/media/demo.mp4)。

- **跳過提示列**顯示片段類別和倒數計時。時間不準時，可以投票或微調起訖時間。
- 在**彈窗**檢視目前影片的片段。展開「UP 片頭／片尾」設定該 UP 主的固定跳過秒數。規則僅存於本機，不列入社群統計。
  <p><img src="docs/media/popup.png" alt="擴充功能彈窗與 UP 主片頭片尾快捷設定" width="340" /></p>
- **設定頁**可依片段類型選擇自動跳過、倍速播放或手動跳過，調整進度條顏色，管理 UP 主規則、白名單和轉載綁定。
  [![擴充功能設定頁](docs/media/settings.png)](docs/media/settings.png)
- [社群資料](https://yingluom.github.io/zh-TW/c/)顯示今日與累計數據。切換 7 天或 14 天及統計指標後，複製網址即可分享目前的趨勢。片段、跳過次數與節省時間按區間加總，提交者按有紀錄的日期計算每日平均。匯出每日 CSV 時，缺漏日留空。
- [服務狀態](https://yingluom.github.io/zh-TW/u/)分開顯示本機網路與過去 24 小時的 48 個自我檢測時段。有異常或缺漏時，可展開紀錄並勾選「只看異常與缺漏」。
  [![專案官網](docs/media/website.png)](docs/media/website.png)

---

## 3. 離線標記與節點測速

[下載離線標記資料包](https://yingluom.github.io/zh-TW/data/) · [備用站](https://bsbc.pages.dev/data/) · [來源與校驗檔][archive]

2026-12-12 的快照收錄 389,978 筆匿名標記。服務中斷或流量受限時可用，播放影片仍需連線。線上正常傳回空清單時，以線上結果為準。

- **1.0.8 正式版**　下載 ZIP，在「設定 → 實驗功能 → 快取管理」中按「匯入 ZIP / CSV」。若有自訂標記，請先匯出備份。
- **開發分支**　按「取得並驗證」後，擴充功能會下載並核對 SHA-256，失敗時改試備用站。仍可手動匯入。彈出視窗可展開查看已摺疊的同類近似片段。
- **選擇節點**　開啟[測速頁][speedtest]時只測主站。本機和自訂節點需手動測速，可選擇是否記住網址。在「設定 → 其他」匯入多行網址或 JSON 清單。自架服務請參閱[本機鏡像指南][mirror]，Firefox 自訂節點需使用 HTTPS。

---

## 4. 常見問題與隱私

- **Firefox 提交失敗？** 若提示尚未授權，請在彈窗或設定啟用社群貢獻。舊版授權後仍可能誤報 502，請更新至 1.0.7.3 或更新版本並重新整理影片頁面。若已授權仍出錯，請附上瀏覽器和擴充功能版本、錯誤碼與重現步驟[回報問題][report]。
- **按了重新載入，版本號沒變？** 這個按鈕只會重讀本機檔案。在 `chrome://extensions` 或 `edge://extensions` 的「詳細資訊」中核對載入路徑，確認新版 `manifest.json` 已覆蓋到這一層。
- **[隱私說明][privacy]**　查詢使用 BV 號和分 P 識別碼。轉載比對還可能傳送來源影片編號和片長。投票或投稿會用到社群身分。可在設定中關閉跳過統計回報。

### 還原社群身分與跳過紀錄

換裝置或從 ZIP 改用商店版後，先保留仍能顯示原貢獻的擴充功能。從 1.0.8 起，在新裝置開啟「設定 → 備份／復原 → 跨裝置移轉」，先備份現有資料，再按「檢查備份檔案」。檔案檢查在本機完成。

| 原裝置版本 | 從原裝置匯出什麼 |
| --- | --- |
| 1.0.6 | 在「匯入／匯出所有其他資料」儲存 `OtherData`。主設定檔 `Config` 不含社群身分，仍可檢查個人跳過紀錄。 |
| 1.0.7 起 | 在仍保有原身分的裝置重新匯出 `Config` 或 `OtherData`。 |
| 1.0.8 起 | 只移轉身分可選「匯出社群身分」。專用 `Identity` 檔案不含個人跳過紀錄。 |

- **找回提交數與幫助他人的統計**　兩端選擇同一社群伺服器。比對備份與原裝置的身分核對碼後，選「僅還原社群身分」，再按「重新整理社群統計」。若提示身分相同，直接重新整理即可。還原會取代目前伺服器的身分和本機暱稱，兩個身分的貢獻不會合併。
- **找回自己的跳過次數與節省時間**　檢查原裝置的 `Config`，選擇「僅還原跳過紀錄」。確認後以備份值覆蓋現有數字，不會累加。

**備份僅供自己使用。** 暱稱、核對碼和舊版使用者 ID 都無法取代遺失的社群身分。請勿在 Issue 或聊天中傳送身分檔案、設定備份、複製的設定內容、核對碼或 Cookie。

---

## 5. 參與貢獻

- **補充標記**　遇到還沒人標記的贊助口播，在播放器標出起訖時間，選好類別，預覽後再提交。已有標記可以直接投票。
- **回報問題**　先看[現有問題][issues]。若需[建立 Issue][report]，請附上瀏覽器、擴充功能版本、重現步驟和相關 BV 號、分 P、時間點。請勿公開社群身分、備份檔案或未遮蔽個資的截圖。
- **改進專案**　可以從修正一處翻譯、補一項測試或完善安裝說明開始。請向此儲存庫的 `community-maintained` 分支提交 PR。

如果它幫你省下了時間，歡迎點個 **Star**，方便下次找到這裡。

## 6. 建置與致謝

使用 Node.js 20 或更新版本和 Python 3。CI 使用 Node.js 24。`npm test` 會先建置 Chrome 版，再執行單元測試。

```sh
npm ci
npm test
```

[社群查詢 API](docs/community-api.md) · [伺服器](worker/README.md) · [瀏覽器測試](docs/playwright-e2e.md) · [貢獻指南](CONTRIBUTING.md)

基於 [hanydd/BilibiliSponsorBlock](https://github.com/hanydd/BilibiliSponsorBlock) 與 [SponsorBlock](https://github.com/ajayyy/SponsorBlock) 開發，由獨立社群維護。
[GPL-3.0](LICENSE) · [後端授權](worker/LICENSE) · [資料授權](https://bsbc.pages.dev/l) · [維護清單](ROADMAP.md) · [相容性](COMPATIBILITY.md) · [瀏覽器圖示](https://github.com/alrra/browser-logos/tree/58881b84c4d73adc03c06fa2c275a7abee02d935/src)

[ch]: https://chromewebstore.google.com/detail/jknlpoolafhfiiokeflifkdkdpngmbbe
[edge]: https://microsoftedge.microsoft.com/addons/detail/pchlimppjijogdbbpchdecmjkkhedlpb
[fx]: https://addons.mozilla.org/firefox/addon/bilibilisponsorblock-community/
[release]: https://github.com/yingluom/BilibiliSponsorBlock/releases/latest
[previous]: https://github.com/yingluom/BilibiliSponsorBlock/releases/tag/community-1.0.7.3
[chrome]: https://yingluom.github.io/d/
[edgezip]: https://yingluom.github.io/ez/
[demo]: https://bsbc.pages.dev/v
[speedtest]: https://yingluom.github.io/zh-TW/n/
[archive]: https://github.com/yingluom/BilibiliSponsorBlock/releases/tag/data-2026-12-12
[mirror]: docs/local-mirror.md
[privacy]: https://yingluom.github.io/zh-TW/privacy/
[report]: https://bsbc.pages.dev/f
[issues]: https://github.com/yingluom/BilibiliSponsorBlock/issues
