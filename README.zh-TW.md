<p align="center">
  <img src="public/icons/IconSponsorBlocker256px.png" width="96" height="96" alt="空降助手 · 社群版" />
</p>

<h1 align="center">空降助手 · 社群版</h1>

<p align="center">
  觀看 B 站時自動跳過社群標記的贊助廣告、片頭片尾與三連提醒，支援倍速快轉、依 UP 主設定固定片頭片尾、一鍵復原和本機鏡像。
</p>

<p align="center">
  <a href="https://bsbc.pages.dev/ch"><img src="https://img.shields.io/badge/Chrome%20%E5%95%86%E5%BA%97-%E4%B8%80%E9%8D%B5%E5%AE%89%E8%A3%9D-215e50?style=flat-square&logo=googlechrome&logoColor=white" alt="Chrome 線上應用程式商店" /></a>
  <a href="https://bsbc.pages.dev/fx"><img src="https://img.shields.io/badge/Firefox%20AMO-%E4%B8%80%E9%8D%B5%E5%AE%89%E8%A3%9D-FF7139?style=flat-square&logo=firefoxbrowser&logoColor=white" alt="Firefox 附加元件商店" /></a>
  <a href="https://bsbc.pages.dev/ch"><img src="https://img.shields.io/badge/Microsoft%20Edge-%E4%B8%80%E9%8D%B5%E5%AE%89%E8%A3%9D-0078D7?style=flat-square&logo=microsoftedge&logoColor=white" alt="Microsoft Edge" /></a>
  <a href="https://yingluom.github.io/r/"><img src="https://img.shields.io/badge/%E9%9B%A2%E7%B7%9A%20ZIP-Chrome%20%2F%20Edge%20%2F%20Firefox-316c60?style=flat-square" alt="離線安裝包" /></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/License-GPL--3.0-486159?style=flat-square" alt="GPL-3.0" /></a>
</p>

<p align="center">
  <a href="README.md">简体中文</a> · <b>繁體中文</b> · <a href="README.en.md">English</a> · <a href="README.ja.md">日本語</a>
</p>

<p align="center">
  <a href="https://yingluom.github.io/zh-TW/">官網</a> ·
  <a href="https://bsbc.pages.dev/v">試播影片</a> ·
  <a href="https://yingluom.github.io/zh-TW/c/">社群數據</a> ·
  <a href="https://bsbc.pages.dev/s">貢獻排行</a> ·
  <a href="https://yingluom.github.io/zh-TW/n/">節點測速</a> ·
  <a href="https://yingluom.github.io/zh-TW/u/">服務狀態</a> ·
  <a href="https://bsbc.pages.dev/f">回報問題</a>
</p>

---

## 1. 安裝

| 瀏覽器 | 安裝方式 | 說明與更新 |
| --- | --- | --- |
| **Chrome** | [**加到 Chrome**][ch] | 安裝後重新整理已開啟的 B 站分頁。 |
| **Firefox** | [**加到 Firefox**][fx] | 桌面版 140+ 與 Android 142+。GitHub 的 Firefox ZIP 僅供測試。 |
| **Edge** | [**從 Chrome 商店安裝**][ch] | 適用於桌面版。手動安裝請選下方的 Edge ZIP。 |
| **手動安裝** | [Chrome ZIP][chrome] · [Edge ZIP][release] | 解壓縮到固定資料夾，開啟開發人員模式，載入含有 `manifest.json` 的資料夾。 |

- **商店版**在商店審核上架後由瀏覽器自動更新。GitHub 的程式碼提交和 ZIP 發布不會直接更新已安裝的商店版。
- **手動版**可每天或每週檢查更新，也可關閉提醒。檢查只會提供下載連結。請依原安裝包選擇 ZIP，覆蓋原資料夾後按「重新載入」，再重新整理影片頁面。切勿先移除。使用 Edge ZIP 的 1.0.7.3 使用者請直接從[發行頁][release]選擇 `Edge-*.zip`。

行動裝置可參考獨立維護的 [yzhao-iop/PiliPlus](https://github.com/yzhao-iop/PiliPlus)，此用戶端已支援社群介面。

---

## 2. 介面與功能

安裝後可開啟[試播範例影片][demo]（`0:47` 起播，約 `0:51` 自動跳至 `1:05`），或觀看[操作錄影][demo-mp4]（[本機檔案](docs/media/demo.mp4)）。

- **跳過提示列**顯示分類和倒數計時，可按 `Enter` 取消跳過，也可投票、微調時間或關閉提示。
  [![播放器跳過提示列](docs/media/skip-notice.png)](docs/media/skip-notice.png)
- 在**彈窗**檢視目前影片的片段。展開「UP 片頭／片尾」設定該 UP 主的固定跳過秒數。規則僅存於本機，不列入社群統計。
  <p><img src="docs/media/popup.png" alt="擴充功能彈窗與 UP 主片頭片尾快捷設定" width="340" /></p>
- **設定頁**可依片段類型選擇自動跳過、倍速播放或手動跳過，調整進度條顏色，管理 UP 主規則、白名單和轉載綁定。
  [![擴充功能設定頁](docs/media/settings.png)](docs/media/settings.png)
- [社群資料](https://yingluom.github.io/zh-TW/c/)顯示今日與累計數據。切換 7 天或 14 天及統計指標後，複製網址即可分享目前的趨勢。片段、跳過次數與節省時間按區間加總，提交者按有紀錄的日期計算每日平均。匯出每日 CSV 時，缺漏日留空。
- [服務狀態](https://yingluom.github.io/zh-TW/u/)分開顯示本機網路與過去 24 小時的 48 個自我檢測時段。有異常或缺漏時，可展開紀錄並勾選「只看異常與缺漏」。[測速頁][speedtest]僅在勾選本機鏡像後連線至預設的本機連接埠。
  [![專案官網](docs/media/website.png)](docs/media/website.png)

> **開發分支預覽**　以下功能尚未包含在 [1.0.7.3][stable]。
>
> - 點選提交選單的「閱讀指南」或分類旁的「?」，可離線檢視 12 類標記說明。回到播放器時仍保留草稿。
> - 連結轉載影片時，點「從簡介填入」擷取簡介中唯一的 YouTube 來源。填入不會自動公開連結。請核對來源與分 P，再點「提交」。連結後可手動更新片段。
> - 用設定頁的放大鏡搜尋「離線」「測速」或「快捷鍵」。↑ ↓ 選擇，Enter 跳轉，Esc 關閉。搜尋在本機完成。
> - 「備份/復原」可單獨還原社群身分或跳過紀錄。匯入離線資料包時顯示移除的重複筆數，格式有誤時標示第一個問題行並保留舊資料。
> - 修正切換合輯時沿用上一集片段、Firefox 貢獻授權按鈕沒有反應的問題。

---

## 3. 節點測速與本機鏡像

- 在「設定 → 實驗功能 → 快取管理」匯入[匿名快照][archive]（2026-12-12，389,978 筆）。斷線或受到流量限制時會自動使用。線上查詢確認沒有片段時，以線上結果為準。
- 在[測速頁][speedtest]比較節點延遲，或在「設定 → 其他」的伺服器設定中批次匯入多行網址或 JSON 清單。
- 如需本機或 NAS 唯讀服務，請依照[本機鏡像指南][mirror]啟動。Firefox 自訂節點需使用 HTTPS，也可直接匯入 ZIP。

---

## 4. 常見問題與隱私

- **Firefox 提交失敗？** 若提示尚未授權，請在彈窗或設定啟用社群貢獻。舊版授權後仍可能誤報 502，請更新至 1.0.7.3 或更新版本並重新整理影片頁面。若已授權仍出錯，請附上瀏覽器和擴充功能版本、錯誤碼與重現步驟[回報問題][report]。
- **請勿分享設定備份**。備份可能包含社群身分和本機暱稱。若要分享片段，請使用匿名資料包。
- **按了重新載入，版本號沒變？** 這個按鈕只會重讀本機檔案。在 `chrome://extensions` 或 `edge://extensions` 的「詳細資訊」中核對載入路徑，確認新版 `manifest.json` 已覆蓋到這一層。
- **換裝置後提交數變成 0？** 先保留仍可顯示貢獻的擴充功能。1.0.6 的主設定檔不含社群身分，請在原裝置匯出「其他資料」的 `OtherData` 檔案。從 1.0.7 開始，也能在保有原身分的裝置重新匯出主設定檔。先備份目標裝置，再到對應欄位匯入。
- **[隱私說明][privacy]**　查詢使用 BV 號和分 P 識別碼。轉載比對還可能傳送來源影片編號和片長。投票或投稿會用到社群身分。可在設定中關閉跳過統計回報。

### 只移轉社群身分或跳過紀錄

目前原始碼新增「設定 → 備份／復原 → 跨裝置移轉」。若安裝的版本尚無此功能，請依照上方步驟操作。

1. 在原裝置選擇「匯出社群身分」。在目標裝置先備份自己的身分，再點「檢查備份檔案」。也能直接檢查舊版的 `OtherData` 或 `Config` 檔案。檢查只在本機進行。
2. 確認兩端使用同一社群伺服器，比對檔案與原裝置的身分核對碼，再點「僅還原社群身分」。重新整理後，提交數、幫助他人跳過次數與節省時間來自同一份伺服器紀錄。不同身分的貢獻不會合併。
3. 自己的跳過次數來自擴充功能儲存在瀏覽器中的統計。需要時從主設定檔選擇「僅還原跳過紀錄」，確認數值後覆寫，不會累加。專用身分檔案不含這項紀錄。

若只剩不含社群身分的備份，暱稱、核對碼與舊版使用者 ID 都無法找回原貢獻。請勿在 Issue 公開備份檔案或其中的內容。

---

## 5. 建置與致謝

使用 Node.js 20 或更新版本和 Python 3。CI 使用 Node.js 24。`npm test` 會先建置 Chrome 版，再執行單元測試。

```sh
npm ci
npm test
```

[社群查詢 API](docs/community-api.md) · [伺服器](worker/README.md) · [瀏覽器測試](docs/playwright-e2e.md) · [貢獻指南](CONTRIBUTING.md)

基於 [hanydd/BilibiliSponsorBlock](https://github.com/hanydd/BilibiliSponsorBlock) 與 [SponsorBlock](https://github.com/ajayyy/SponsorBlock) 開發，由獨立社群維護。
[GPL-3.0](LICENSE) · [後端授權](worker/LICENSE) · [資料授權](https://bsbc.pages.dev/l) · [維護清單](ROADMAP.md) · [相容性](COMPATIBILITY.md)

[ch]: https://bsbc.pages.dev/ch
[fx]: https://bsbc.pages.dev/fx
[release]: https://github.com/yingluom/BilibiliSponsorBlock/releases/latest
[stable]: https://github.com/yingluom/BilibiliSponsorBlock/releases/tag/community-1.0.7.3
[chrome]: https://yingluom.github.io/d/
[demo]: https://bsbc.pages.dev/v
[demo-mp4]: https://yingluom.github.io/demo.mp4
[speedtest]: https://yingluom.github.io/zh-TW/n/
[archive]: https://github.com/yingluom/BilibiliSponsorBlock/releases/tag/data-2026-12-12
[mirror]: docs/local-mirror.md
[privacy]: https://yingluom.github.io/zh-TW/privacy/
[report]: https://bsbc.pages.dev/f
