[简体中文](README.md) · **繁體中文** · [English](README.en.md) · [日本語](README.ja.md)

# 片段導航｜B 站社群版

自動跳過 B 站影片中由社群標記的贊助片段。

**[下載 Chrome 擴充功能](https://github.com/yingluom/BilibiliSponsorBlock/releases/download/community-0.18.0-r2/Chrome-community-stats.zip)** · [原始碼與發行版本](https://github.com/yingluom/BilibiliSponsorBlock/releases/tag/community-0.18.0-r2) · [貢獻排行](https://bili-community-segments-pilot-20261205.young-heart-7bbd.workers.dev/stats) · [專案網站](https://bsb.young-heart-7bbd.workers.dev/zh-TW)

## 安裝與更新

1. 下載 **`Chrome-community-stats.zip`**，解壓縮到固定的資料夾。不要選 GitHub 自動產生的 `Source code`。
2. 開啟 `chrome://extensions`，啟用「開發人員模式」，按「載入未封裝項目」。
3. 選取直接含有 `manifest.json` 的資料夾。若仍裝有舊版，只啟用一個版本。不必設定伺服器。

**更新：** 用新版檔案替換原資料夾的內容，按擴充功能卡片上的「重新載入」，再重新整理 B 站分頁。除非要重設本機設定，否則不必先移除擴充功能。社群版目前未在 Chrome 線上應用程式商店上架。

## 使用方式

| 功能 | 操作 |
| --- | --- |
| 自動跳過 | 正常播放，有符合的標記時會自動跳過；可從提示取消跳過。 |
| 提交與修正 | 在播放器記錄起迄時間，選擇分類並預覽後提交；可在跳過提示中投票或修正。 |
| 我的貢獻 | 從擴充功能彈出視窗查看近期提交、貢獻日曆與社群排行榜。 |
| 轉載綁定 | 在影片簡介區提交 YouTube 原片。來源連結必須唯一相符，分 P 與片長也要符合。 |

[試播影視颶風的飛機影片](https://www.bilibili.com/video/BV1fVySYpEtH/?t=47)。從 47 秒開始播放，預設設定下會在約 51 秒處跳到 65 秒。

標記服務限流或暫時故障時，可沿用本機最近一小時儲存的同一分 P 標記。彈窗會提示目前使用的是快取，可在設定中停用。

## 沒有跳過？

先檢查總開關、贊助分類設定及頻道白名單。若試播正常，其他影片或分 P 可能尚未有標記。更新後請重新整理分頁並確認只啟用一個版本。到 [Issues][issues] 回報時，附上瀏覽器與擴充功能版本、BV 號、分 P 和重現步驟，請勿附上 Cookie、權杖或完整紀錄。

## 資料與開發

歷史標記分批恢復，不移轉舊帳號或個人排名。新貢獻以本機產生的社群身分統計；儲存庫不含歷史原始資料庫或正式環境憑證。

使用 Node.js 20+：`npm ci` → `npm run build:chrome`，產物在 `dist/`；`npm test` 執行建置與單元測試。發行頁附原始碼與 `SHA256SUMS.txt`。另見[後端](worker/)及[網站](site/)。

## 上游與授權

非官方社群維護版 — [hanydd/BilibiliSponsorBlock](https://github.com/hanydd/BilibiliSponsorBlock). 歷史標記分批恢復，不移轉舊帳號。

[GPL-3.0](LICENSE) · [Worker](worker/LICENSE) · [Data](https://bili-community-segments-pilot-20261205.young-heart-7bbd.workers.dev/license) · [SponsorBlock](https://sponsor.ajay.app/database)

[issues]: https://github.com/yingluom/BilibiliSponsorBlock/issues/new/choose
