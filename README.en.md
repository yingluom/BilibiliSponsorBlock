[简体中文](README.md) · [繁體中文](README.zh-TW.md) · **English** · [日本語](README.ja.md)

# BilibiliSponsorBlock Community

Automatically skip sponsor segments marked by the Bilibili community.

**[Add to Chrome](https://chromewebstore.google.com/detail/jknlpoolafhfiiokeflifkdkdpngmbbe)** · [Stable release](https://yingluom.github.io/r) · [Chrome ZIP](https://yingluom.github.io/d) · [Try a video](https://yingluom.github.io/v) · [Service status](https://yingluom.github.io/u) · [Telegram channel](https://t.me/bilibiliadskip)

Open the in-player popup for new stable release notices, or check manually in Settings. Firefox ZIPs on GitHub are unsigned desktop test builds. See [compatibility](COMPATIBILITY.md) for other browsers.

See [community data](https://yingluom.github.io/en/c/) for totals, 7- and 14-day trends, and the segment category breakdown.

## See it in use

[Watch the screen recording (MP4)](https://yingluom.github.io/demo.mp4) · [Player popup and segment times](docs/media/popup.png) · [Settings and category rules](docs/media/settings.png)

## Install and update

Chrome updates store installations automatically. For a manual ZIP installation, replace the files in the original folder and reload the extension.

Install version 1.0.4 from the [Chrome Web Store](https://chromewebstore.google.com/detail/jknlpoolafhfiiokeflifkdkdpngmbbe) or use the Chrome ZIP linked above.

### Install or update a ZIP manually

1. Download **`Chrome-community-stats.zip`** and extract it to a permanent folder. Do not download GitHub's automatically generated `Source code` archive.
2. Open `chrome://extensions`, turn on **Developer mode**, and click **Load unpacked**.
3. Select the folder that directly contains `manifest.json`. Leave only one copy enabled. No server configuration is needed.

**Updating:** Replace the files in that same folder, click **Reload** on the extension card, and refresh any open Bilibili tabs. Do not uninstall first unless you want to reset local settings.

## Using the extension

In Settings, open Behavior → Segment settings to choose a playback action. Expand a category description when you need an example. On the community dashboard, switch between 7 and 14 days and open “View daily figures” for the underlying counts.

| Feature | Where to find it |
| --- | --- |
| Automatic skipping | Play as usual. If a matching segment exists, the extension skips it; use the skip notice to undo it. |
| Submissions and corrections | Use the player controls to mark start and end times, choose a category, preview, and submit. Vote or correct a category from the skip notice. |
| My contributions | Open it from the extension popup for recent submissions, the contribution calendar, and community rankings. |
| Reupload linking | Submit the original YouTube link from the Bilibili description area. The page must contain one matching source link, and the video part and duration must match. |

[Try the sample video](https://yingluom.github.io/v). With default settings, start at 47 seconds and playback should skip from around 51 to 65 seconds.

During rate limiting or a temporary outage, playback can use markers saved on this device within the past hour for the same video part. The popup labels cached markers, and the setting can be turned off.

## Troubleshooting

Check that the main toggle is on, the sponsor category is set to skip automatically, and the channel is not on your allowlist. If the demo works but another video does not, that video or part may not have a segment yet. After updating, refresh the tab and make sure only one copy is enabled.

When opening an [issue][issues], include browser and extension versions, the BV ID and part, reproduction steps, and what you expected. Do not include cookies, tokens, or full browser logs.

## Data and development

Historical segments are restored in batches. Old accounts and individual rankings are not migrated. New contributions use a locally generated community identity. The repository does not contain the original historical database or production credentials.

With Node.js 20+, run `npm ci` and `npm run build:chrome` to build into `dist/`; `npm test` runs the build and unit tests. Releases include corresponding source and `SHA256SUMS.txt`. See also the [backend](worker/) and [website](site/).

## Upstream and licenses

Unofficial community fork — [hanydd/BilibiliSponsorBlock](https://github.com/hanydd/BilibiliSponsorBlock). Historical segments are being restored in batches. Old accounts are not migrated.

[GPL-3.0](LICENSE) · [Worker](worker/LICENSE) · [Data](https://yingluom.github.io/l) · [SponsorBlock](https://sponsor.ajay.app/database)

[issues]: https://yingluom.github.io/f
