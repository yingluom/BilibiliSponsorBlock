<p align="center">
  <img src="public/icons/IconSponsorBlocker256px.png" width="96" height="96" alt="BilibiliSponsorBlock Community" />
</p>

<h1 align="center">BilibiliSponsorBlock · Community</h1>

<p align="center">
  Automatically skip community-marked sponsors, intros, outros, and interaction prompts on Bilibili, with fast-forward playback, per-uploader intro/outro rules, one-click undo, and local mirror support.
</p>

<p align="center">
  <a href="https://bsbc.pages.dev/ch"><img src="https://img.shields.io/badge/Chrome%20Store-Install-215e50?style=flat-square&logo=googlechrome&logoColor=white" alt="Chrome Web Store" /></a>
  <a href="https://bsbc.pages.dev/fx"><img src="https://img.shields.io/badge/Firefox%20AMO-Install-FF7139?style=flat-square&logo=firefoxbrowser&logoColor=white" alt="Firefox Add-ons" /></a>
  <a href="https://bsbc.pages.dev/ch"><img src="https://img.shields.io/badge/Microsoft%20Edge-Install-0078D7?style=flat-square&logo=microsoftedge&logoColor=white" alt="Microsoft Edge" /></a>
  <a href="https://yingluom.github.io/r/"><img src="https://img.shields.io/badge/Offline%20ZIP-Chrome%20%2F%20Edge%20%2F%20Firefox-316c60?style=flat-square" alt="Offline ZIPs" /></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/License-GPL--3.0-486159?style=flat-square" alt="GPL-3.0" /></a>
</p>

<p align="center">
  <a href="README.md">简体中文</a> · <a href="README.zh-TW.md">繁體中文</a> · <b>English</b> · <a href="README.ja.md">日本語</a>
</p>

<p align="center">
  <a href="https://yingluom.github.io/en/">Website</a> ·
  <a href="https://bsbc.pages.dev/v">Demo</a> ·
  <a href="https://yingluom.github.io/en/c/">Stats</a> ·
  <a href="https://bsbc.pages.dev/s">Leaderboard</a> ·
  <a href="https://yingluom.github.io/en/n/">Speedtest</a> ·
  <a href="https://yingluom.github.io/en/u/">Status</a> ·
  <a href="https://bsbc.pages.dev/f">Report Issue</a>
</p>

---

## 1. Install

| Browser | Install | Updates & Notes |
| --- | --- | --- |
| **Chrome** | [**Add to Chrome**][ch] | Refresh open Bilibili tabs after installation. |
| **Firefox** | [**Add to Firefox**][fx] | Desktop 140+ or Android 142+. The Firefox ZIP on GitHub is for testing only. |
| **Edge** | [**Install from Chrome Web Store**][ch] | On desktop, use the store or the Edge ZIP below. |
| **Manual install** | [Chrome ZIP][chrome] · [Edge ZIP][release] | Extract to a permanent folder, enable Developer mode and load the unpacked folder containing `manifest.json`. |

- **Store installs** update through the browser after store approval. A GitHub commit or release alone does not update a store installation.
- **Manual installs** can check daily, weekly or never. Checks only offer a download. Match the ZIP to your original package, overwrite the same folder, select **Reload** and refresh the video page. Keep the extension installed. If you installed the Edge ZIP of 1.0.7.3, choose `Edge-*.zip` directly from [Releases][release].

For mobile, the independently maintained [yzhao-iop/PiliPlus](https://github.com/yzhao-iop/PiliPlus) client supports the community API.

---

## 2. UI & Features

Try the [sample marked video][demo] (starts at `0:47`, skips around `0:51` → `1:05`) or watch the [demo recording][demo-mp4] ([local MP4](docs/media/demo.mp4)).

- **Skip notices** show the category and countdown. Press `Enter` to undo a skip, or use the controls to vote, adjust the timing or hide a notice.
  [![Player skip notice](docs/media/skip-notice.png)](docs/media/skip-notice.png)
- Open the **popup** to inspect segments. Expand **UP Intro / Outro** to skip a fixed number of seconds for this creator. These rules stay on your device and do not count toward community stats.
  <p><img src="docs/media/popup.png" alt="Extension popup and per-uploader intro/outro bar" width="340" /></p>
- **Settings** lets you choose how to handle each segment category, change timeline colors, manage creator rules and allowlists, and link reuploads.
  [![Extension settings](docs/media/settings.png)](docs/media/settings.png)
- [Community data](https://yingluom.github.io/en/c/) shows today’s activity and all-time totals. Choose a metric and a 7- or 14-day period, then copy the address to share that view. Submissions, skips and time saved are summed over the period. Submitters are averaged across recorded days. Missing days stay blank in the daily CSV.
- [Service status](https://yingluom.github.io/en/u/) separates your connection from 48 half-hour checks over the past day. If any checks failed or are missing, expand the history and select **Only failed or missing checks**. [Speedtest][speedtest] contacts the default local mirror only if selected.
  [![Project website](docs/media/website.png)](docs/media/website.png)

> **Development preview** · These changes are not included in [1.0.7.3][stable].
>
> - Open **Read guide** in the submission menu or select **?** beside a category. All 12 category descriptions work offline. Your draft stays in the player.
> - When linking a reupload, select **Use description** to fill in the single YouTube source from the description. Filling the field does not publish a link. Verify the source and video part, then select **Submit**. You can refresh linked segments manually.
> - Select the magnifying glass in Settings to search locally for “offline”, “connections” or “shortcuts”. Use ↑ ↓ to select, Enter to jump and Esc to close.
> - **Backup** can restore your identity or skip totals separately. Offline imports show the duplicate count and keep your previous data if a row is invalid, identifying the first affected line.
> - Fixes cover stale segments after switching episodes and an unresponsive Firefox contribution permission button.

---

## 3. Node Speedtest & Local Mirror

- Import the [anonymous snapshot][archive] (389,978 skip segments as of 2026-12-12) under **Settings → Experiments → Manage cache**. It is used during outages and rate limits. An empty response from the live service takes precedence.
- Compare connections on the [speed test page][speedtest]. Under **Settings → Advanced**, import server addresses one per line or as a JSON list.
- To run a read-only server on your computer or NAS, see the [local mirror guide][mirror]. Firefox requires HTTPS for custom servers. You can also import the ZIP directly.

---

## 4. Troubleshooting & Privacy

- **Cannot submit in Firefox?** If prompted, enable community contributions in the popup or Settings. Older versions can report 502 even after approval. Update to 1.0.7.3 or later and reload the video. If this persists, [report the issue][report] with browser and extension versions, error code and steps to reproduce.
- **Keep settings backups private.** They can include your community identity and local name. Only share anonymous segment data.
- **Still on the old version after Reload?** This button only rereads local files. Open **Details** at `chrome://extensions` or `edge://extensions` and check that the new `manifest.json` is in the loaded folder.
- **Submissions dropped to zero after a move?** Keep the installation that still shows your contributions. Version 1.0.6 saved the community identity in the `OtherData` file, outside the main config. From 1.0.7 onward you can also export a fresh main config from the original installation. Back up the destination first, then import in the matching section.
- **[Privacy][privacy]** · Lookups use the video and part IDs. Reupload matching may also send the source video ID and duration. Votes and submissions use your community identity. You can disable skip reporting in Settings.

### Restore just your identity or skip totals

The source branch adds **Settings → Backup → Move to another device**. If your version lacks this panel, use the steps above.

1. Export your identity on the original device. Save a separate backup of the destination, then choose **Check backup file**. You can also check older `OtherData` or `Config` files locally.
2. Use the same community server on both devices. Compare the file’s identity code with the original device, then select **Restore identity only**. Both installations can now refresh the same submissions, skips by others and time saved for others. Separate identities cannot be merged.
3. Your own skip totals come from browser settings. **Restore skip totals only** replaces them with the values in a main config after confirmation. The dedicated identity file omits these totals.

A nickname, comparison code or legacy user ID cannot recover a missing identity. Never post backup files or their contents in issues.

---

## 5. Build & Credits

Use Node.js 20 or later and Python 3. CI uses Node.js 24. `npm test` builds the Chrome extension and runs the unit tests.

```sh
npm ci
npm test
```

[Community API](docs/community-api.md) · [Server](worker/README.md) · [Browser tests](docs/playwright-e2e.md) · [Contributing](CONTRIBUTING.md)

Built upon [hanydd/BilibiliSponsorBlock](https://github.com/hanydd/BilibiliSponsorBlock) and [SponsorBlock](https://github.com/ajayyy/SponsorBlock), independently maintained by the community.
[GPL-3.0](LICENSE) · [Worker License](worker/LICENSE) · [Data License](https://bsbc.pages.dev/l) · [Roadmap](ROADMAP.md) · [Compatibility](COMPATIBILITY.md)

[ch]: https://bsbc.pages.dev/ch
[fx]: https://bsbc.pages.dev/fx
[release]: https://github.com/yingluom/BilibiliSponsorBlock/releases/latest
[stable]: https://github.com/yingluom/BilibiliSponsorBlock/releases/tag/community-1.0.7.3
[chrome]: https://yingluom.github.io/d/
[demo]: https://bsbc.pages.dev/v
[demo-mp4]: https://yingluom.github.io/demo.mp4
[speedtest]: https://yingluom.github.io/en/n/
[archive]: https://github.com/yingluom/BilibiliSponsorBlock/releases/tag/data-2026-12-12
[mirror]: docs/local-mirror.md
[privacy]: https://yingluom.github.io/en/privacy/
[report]: https://bsbc.pages.dev/f
