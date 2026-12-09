[简体中文](README.md) · [繁體中文](README.zh-TW.md) · **English** · [日本語](README.ja.md)

# BilibiliSponsorBlock Community

Skip sponsor messages, intros, outros, and interaction reminders marked by the Bilibili community. Choose automatic skipping, manual skipping, muting, or timeline markers for each category. You can undo a skip right from the notice.

**[Add to Chrome](https://chromewebstore.google.com/detail/jknlpoolafhfiiokeflifkdkdpngmbbe)** · [Stable release](https://yingluom.github.io/r) · [Chrome ZIP](https://yingluom.github.io/d) · [Try a video](https://yingluom.github.io/v) · [Service status](https://yingluom.github.io/u) · [Telegram channel](https://t.me/bilibiliadskip)

See [community data](https://yingluom.github.io/en/c/) for totals, 7- and 14-day trends, and the segment category breakdown.

## See it in use

[Watch the screen recording (MP4)](https://yingluom.github.io/demo.mp4) · [Player popup and segment times](docs/media/popup.png) · [Settings and category rules](docs/media/settings.png)

## Install and update

The [Chrome Web Store](https://chromewebstore.google.com/detail/jknlpoolafhfiiokeflifkdkdpngmbbe) currently offers **1.0.4** and updates it automatically. The [GitHub release][release-version] has **1.0.6** for manual installation. Download the named asset below rather than GitHub’s generated `Source code` archive.

| Browser | Installation |
| --- | --- |
| Chrome desktop | Extract [`Chrome-community-stats.zip`](https://yingluom.github.io/d) to a permanent folder. Open `chrome://extensions`, turn on **Developer mode**, click **Load unpacked**, and select the folder directly containing `manifest.json`. |
| Edge desktop | Extract `Edge-BilibiliSponsorBlock-Community-1.0.6.zip` from the [release][release-version]. Turn on developer mode at `edge://extensions` and load the folder containing `manifest.json`. [Edge Add-ons submission is paused][edge-store]. |
| Firefox desktop (140+) | For everyday use, install from [Mozilla Add-ons](https://addons.mozilla.org/en-US/firefox/addon/bilibilisponsorblock-community/) (currently 0.18.0). The [GitHub 1.0.6 ZIP][release-version] is an unsigned test build: load it temporarily from `about:debugging#/runtime/this-firefox` and reload it after each browser restart. The channels use different version numbers, and the store build does not include the community backup fix in this change. |
| Safari, Firefox for Android | Safari is for [development testing](CONTRIBUTING.md) only. Firefox for Android is unverified. See [compatibility](COMPATIBILITY.md). |

**Updating an unpacked Chrome or Edge installation:** Replace the files in the original folder, click **Reload** on the existing extension card, check its version, then refresh open Bilibili tabs. Keep only one copy enabled and don’t uninstall first. If the version hasn’t changed, check the loaded path in the extension card’s details. The player popup can notify you of new releases, and you can also check manually in Settings.

## Using the extension

In Settings, open Behavior → Segment settings to choose a playback action. Expand a category description when you need an example. On the community dashboard, switch between 7 and 14 days and open “View daily figures” for the underlying counts.

| Feature | Where to find it |
| --- | --- |
| Automatic skipping | Play as usual. If a matching segment exists, the extension skips it; use the skip notice to undo it. |
| Submissions and corrections | Use the player controls to mark start and end times, choose a category, preview, and submit. Vote or correct a category from the skip notice. |
| My contributions | Open it from the extension popup for recent submissions, the contribution calendar, and community rankings. |
| Reupload linking | Submit the original YouTube link from the Bilibili description area. The page must contain one matching source link, and the video part and duration must match. |

[Try the sample video](https://yingluom.github.io/v). With the default sponsor rule, start at 0:47 and check that playback jumps from around 0:51 to 1:05. Then use the skip notice to undo the jump.

During rate limiting or a temporary outage, playback can use markers saved on this device within the past hour for the same video part. The popup labels cached markers, and the setting can be turned off.

## Troubleshooting

Check that the main toggle is on, the sponsor category is set to skip automatically, and the channel is not on your allowlist. If the demo works but another video does not, that video or part may not have a segment yet. After updating, refresh the tab and make sure only one copy is enabled.

When opening an [issue][issues], include browser and extension versions, the BV ID and part, reproduction steps, and what you expected. Do not include cookies, tokens, or full browser logs.

## Data and development

Historical segments are restored in batches. Old accounts and individual rankings are not migrated. New contributions use a locally generated community identity. The repository does not contain the original historical database or production credentials.

### Back up your community identity before switching browsers

1. In the old browser, open extension Settings → **Backup/Restore** → **Import/Export All Other Data**, then click **Save to file**.
2. In the new browser or installation, go to the same section, click **Load from file**, and select the JSON file. Open **My contributions** to check your history and display name.

**Import/Export All Options** backs up ordinary settings and does not include your community identity. The **Other Data** file includes an installation credential that can be used to submit or vote as you. Keep it private: don’t share it or attach it to an issue. A legacy backup without your community identity cannot restore access to earlier contributions.

### Build and test

With Node.js 20+, run `npm ci` to install dependencies, `npm run build:chrome` to build into `dist/`, and `npm test` to build and run unit tests. See the [Playwright guide](docs/playwright-e2e.md) for browser tests, the [contributor guide](CONTRIBUTING.md) for development, and the [publishing guide](docs/publishing.md) for releases. The [GitHub release assets][release-version] include the corresponding source and `SHA256SUMS.txt`. See also the [backend](worker/) and [website](site/).

## Licenses and credits

The community maintains this extension independently. Use this repository for bug reports, suggestions, and release notes.

[Client GPL-3.0](LICENSE) · [Community notices and credits](COMMUNITY-NOTICE.txt) · [App store licensing](LICENSE-APPSTORE.txt) · [Backend license](worker/LICENSE) · [Data provenance and licensing](https://yingluom.github.io/l) · [Public dataset notes](https://sponsor.ajay.app/database) · [Roadmap](ROADMAP.md)

[issues]: https://yingluom.github.io/f
[release-version]: https://github.com/yingluom/BilibiliSponsorBlock/releases/tag/community-1.0.6
[edge-store]: https://github.com/yingluom/BilibiliSponsorBlock/issues/2
