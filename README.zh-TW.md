[简体中文](README.md) · **繁體中文** · [English](README.en.md) · [日本語](README.ja.md)

# 空降助手 · 社群版

自動跳過 B 站影片中由社群標記的贊助、片頭片尾和互動提醒。可依類別選擇自動跳過、手動跳過、靜音或只顯示時間軸標記，誤跳也能立即復原。

**[加到 Chrome](https://chromewebstore.google.com/detail/jknlpoolafhfiiokeflifkdkdpngmbbe)** · [下載穩定版](https://yingluom.github.io/r) · [Chrome ZIP](https://yingluom.github.io/d) · [試播](https://yingluom.github.io/v) · [服務狀態](https://yingluom.github.io/u) · [Telegram 頻道](https://t.me/bilibiliadskip)

查看[社群數據](https://yingluom.github.io/zh-TW/c/)中的累計、7／14 天趨勢與分類分布。

## 實際操作

在設定頁選擇「行為 → 片段設定」調整播放方式，需要時再展開類別說明。社群數據頁可切換最近 7 天或 14 天，展開每日明細即可查看數值。

[觀看操作錄影 (MP4)](https://yingluom.github.io/demo.mp4) · [播放器彈窗與標註區間](docs/media/popup.png) · [設定頁與分類規則](docs/media/settings.png)

## 安裝與更新

[Chrome 線上應用程式商店](https://chromewebstore.google.com/detail/jknlpoolafhfiiokeflifkdkdpngmbbe)目前提供 **1.0.4**，由 Chrome 自動更新。[GitHub 發行頁][release-version]提供 **1.0.6** 的手動安裝套件。請下載下列附件，不要選 GitHub 自動產生的 `Source code`。

| 瀏覽器 | 安裝方式 |
| --- | --- |
| Chrome 桌面版 | 下載 [`Chrome-community-stats.zip`](https://yingluom.github.io/d) 並解壓縮到固定資料夾。到 `chrome://extensions` 啟用「開發人員模式」，按「載入未封裝項目」，選取直接含有 `manifest.json` 的資料夾。 |
| Edge 桌面版 | 從[發行頁][release-version]下載 `Edge-BilibiliSponsorBlock-Community-1.0.6.zip` 並解壓縮。在 `edge://extensions` 啟用開發人員模式，再載入含有 `manifest.json` 的資料夾。[Edge 市集送審已暫停][edge-store]。 |
| Firefox 桌面版（140+） | 日常使用請從 [Mozilla 附加元件商店](https://addons.mozilla.org/en-US/firefox/addon/bilibilisponsorblock-community/) 安裝（目前為 0.18.0）。GitHub [1.0.6 ZIP][release-version] 是未簽署的測試套件，只能透過 `about:debugging#/runtime/this-firefox` 暫時載入；重新啟動後需再次載入。兩個渠道的版本號不同，商店版不含本次的備份修正。 |
| Safari、Firefox Android | Safari 僅供[開發測試](CONTRIBUTING.md)，Firefox Android 尚未驗證。另見[相容性說明](COMPATIBILITY.md)。 |

**更新 Chrome 或 Edge 的 ZIP 版：** 用新版檔案覆蓋原資料夾，在原擴充功能卡片上按「重新載入」，確認卡片上的版本號，再重新整理已開啟的 B 站分頁。不必先移除擴充功能；若同時安裝商店版和 ZIP 版，只啟用其中一個。版本未變時，請在卡片的「詳細資料」中確認載入路徑。播放器內的彈出視窗與擴充功能設定都可以查看更新。

## 使用方式

| 功能 | 操作 |
| --- | --- |
| 自動跳過 | 正常播放，有符合的標記時會自動跳過；可從提示取消跳過。 |
| 提交與修正 | 在播放器記錄起迄時間，選擇分類並預覽後提交；可在跳過提示中投票或修正。 |
| 我的貢獻 | 從擴充功能彈出視窗查看近期提交、貢獻日曆與社群排行榜。 |
| 轉載綁定 | 在影片簡介區提交 YouTube 原片。來源連結必須唯一相符，分 P 與片長也要符合。 |

[試播影片](https://yingluom.github.io/v)。從 47 秒開始播放，使用預設贊助規則時，會從約 51 秒跳到 65 秒。按跳過提示中的復原按鈕，可確認是否回到該片段。

標記服務限流或暫時故障時，可沿用本機最近一小時儲存的同一分 P 標記。彈窗會提示目前使用的是快取，可在設定中停用。

## 沒有跳過？

先檢查總開關、贊助分類設定及頻道白名單。若試播正常，其他影片或分 P 可能尚未有標記。更新後請重新整理分頁並確認只啟用一個版本。到 [Issues][issues] 回報時，附上瀏覽器與擴充功能版本、BV 號、分 P 和重現步驟，請勿附上 Cookie、權杖或完整紀錄。

## 資料與開發

歷史標記分批恢復，不移轉舊帳號或個人排名。新貢獻以本機產生的社群身分統計；儲存庫不含歷史原始資料庫或正式環境憑證。

### 更換瀏覽器前備份社群身分

1. 在原瀏覽器開啟擴充功能設定 →「備份/復原」→「匯入/匯出所有其他資料」，按「儲存到文件」。
2. 在新瀏覽器或重新安裝後，回到同一區，按「從文件載入」，選取剛儲存的 JSON 檔。匯入後，開啟「我的貢獻」確認記錄和暱稱。

「匯入/匯出所有選項」只備份一般設定，不包含社群身分。「其他資料」檔案含安裝憑證，可以用你的身分提交或投票。請妥善保管，不要分享給他人或上傳至 Issues。未保留社群身分的舊備份無法找回先前的貢獻。

### 建置與測試

使用 Node.js 20 以上版本。執行 `npm ci` 安裝依賴、`npm run build:chrome` 建置至 `dist/`，以及 `npm test` 建置並執行單元測試。瀏覽器測試見 [Playwright 指南](docs/playwright-e2e.md)，建置與發行流程見[開發文件](CONTRIBUTING.md)和[發行說明](docs/publishing.md)。[GitHub 發行附件][release-version]內含對應的原始碼與 `SHA256SUMS.txt`。另見[後端](worker/)及[網站](site/)。

## 授權與署名

空降助手由社群獨立維護。問題、建議與發行資訊皆在本儲存庫管理。

[用戶端 GPL-3.0](LICENSE) · [社群版聲明與署名](COMMUNITY-NOTICE.txt) · [商店發佈授權](LICENSE-APPSTORE.txt) · [後端授權](worker/LICENSE) · [資料來源與授權](https://yingluom.github.io/l) · [公開資料庫說明](https://sponsor.ajay.app/database) · [維護清單](ROADMAP.md)

[issues]: https://yingluom.github.io/f
[release-version]: https://github.com/yingluom/BilibiliSponsorBlock/releases/tag/community-1.0.6
[edge-store]: https://github.com/yingluom/BilibiliSponsorBlock/issues/2
