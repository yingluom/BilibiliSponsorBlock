<p align="center">
  <img src="public/icons/IconSponsorBlocker256px.png" width="72" height="72" alt="BilibiliSponsorBlock Community" />
</p>

<h1 align="center">BilibiliSponsorBlock · Community</h1>

<p align="center">
  Skip sponsors, intros, credits and calls to subscribe on Bilibili using community timestamps.<br />Fast-forward instead, press <kbd>Enter</kbd> to undo a skip, or set a fixed intro for a favorite creator.
</p>

<p align="center">
  <a href="docs/media/skip-notice.png"><img src="docs/media/skip-notice.png" alt="Player skip notice" width="420" /></a>
</p>

<p align="center">
  <b><a href="https://yingluom.github.io/demo.mp4">▶ Watch the demo</a></b> ·
  <a href="#1-install">Install</a> ·
  <a href="https://yingluom.github.io/en/">Website</a> ·
  <a href="#5-contribute">Contribute</a> ·
  <a href="https://bsbc.pages.dev/f">Report an issue</a>
</p>

<p align="center">
  <a href="README.md">简体中文</a> · <a href="README.zh-TW.md">繁體中文</a> · <b>English</b> · <a href="README.ja.md">日本語</a>
</p>

## 1. Install

| Browser | Install | Updates & Notes |
| --- | --- | --- |
| **Chrome** | [**Add to Chrome**][ch] | Refresh open Bilibili tabs after installation. |
| **Edge** | [**Add to Edge**][edge] | Install from Microsoft Edge Add-ons. |
| **Firefox** | [**Add to Firefox**][fx] | Desktop 140+ or Android 142+. The Firefox ZIP on GitHub is for testing only. |

- **Store installs** update through the browser after store approval. A GitHub commit or release alone does not update a store installation.
- **Installing a ZIP** · Download the [Chrome ZIP][chrome] or choose `Edge-*.zip` from [Releases][release]. Extract it to a permanent folder. Enable Developer mode at `chrome://extensions` or `edge://extensions` and load the unpacked folder containing `manifest.json`.
- **Updating a ZIP** · Choose daily, weekly or no update checks. Download the matching ZIP, overwrite the same folder, select **Reload** and refresh the video page. Keep the extension installed. If you use the 1.0.7.3 Edge ZIP, select `Edge-*.zip` manually on [Releases][release].

[Packages, checksums and source](https://yingluom.github.io/r/)

For mobile, the independently maintained [yzhao-iop/PiliPlus](https://github.com/yzhao-iop/PiliPlus) client supports the community API.

---

## 2. UI & Features

<p>
  <a href="https://yingluom.github.io/en/c/">Stats</a> ·
  <a href="https://bsbc.pages.dev/s">Leaderboard</a> ·
  <a href="https://yingluom.github.io/en/n/">Speedtest</a> ·
  <a href="https://yingluom.github.io/en/u/">Status</a>
</p>

After installation, open the [sample video][demo] at `0:47`. With default settings it should skip from about `0:51` to `1:05`. Press `Enter` while the notice is visible to replay what you skipped. A [recording](docs/media/demo.mp4) is also available in this repository.

- **Skip notices** show the category and a countdown. You can vote on a segment or adjust its timing.
- Open the **popup** to inspect segments. Expand **UP Intro / Outro** to skip a fixed number of seconds for this creator. These rules stay on your device and do not count toward community stats.
  <p><img src="docs/media/popup.png" alt="Extension popup and per-uploader intro/outro bar" width="340" /></p>
- **Settings** lets you choose how to handle each segment category, change timeline colors, manage creator rules and allowlists, and link reuploads.
  [![Extension settings](docs/media/settings.png)](docs/media/settings.png)
- [Community data](https://yingluom.github.io/en/c/) shows today’s activity and all-time totals. Choose a metric and a 7- or 14-day period, then copy the address to share that view. Submissions, skips and time saved are summed over the period. Submitters are averaged across recorded days. Missing days stay blank in the daily CSV.
- [Service status](https://yingluom.github.io/en/u/) separates your connection from 48 half-hour checks over the past day. If any checks failed or are missing, expand the history and select **Only failed or missing checks**. [Speedtest][speedtest] contacts the default local mirror only if selected.
  [![Project website](docs/media/website.png)](docs/media/website.png)

> **Changes in 1.0.8** · Compared with [1.0.7.3][previous]. Check [Releases][release] for available downloads. Store versions may differ.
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

In 1.0.8 or later, open **Settings → Backup → Move to another device**. For earlier versions, use the steps above.

1. Export your identity on the original device. Save a separate backup of the destination, then choose **Check backup file**. You can also check older `OtherData` or `Config` files locally.
2. Use the same community server on both devices. Compare the file’s identity code with the original device, then select **Restore identity only**. Both installations can now refresh the same submissions, skips by others and time saved for others. Separate identities cannot be merged.
3. Your own skip totals come from browser settings. **Restore skip totals only** replaces them with the values in a main config after confirmation. The dedicated identity file omits these totals.

A nickname, comparison code or legacy user ID cannot recover a missing identity. Never post backup files or their contents in issues.

---

## 5. Contribute

- **Mark a segment.** Found a sponsor read without timestamps? Mark the start and end in the player, choose a category and preview it before submitting. Vote on existing segments to help others.
- **Report a bug.** Check [open issues][issues] first. In a [new report][report], include your browser and extension versions, steps to reproduce and any relevant BV ID, part number and timestamp. Keep identity details, backups and unredacted screenshots private.
- **Improve the extension.** Start with a translation, a regression test or a clearer installation step. Open a pull request against `community-maintained` in this repository.

If the extension saves you time, give it a **Star** so you can find it again.

## 6. Build & Credits

Use Node.js 20 or later and Python 3. CI uses Node.js 24. `npm test` builds the Chrome extension and runs the unit tests.

```sh
npm ci
npm test
```

[Community API](docs/community-api.md) · [Server](worker/README.md) · [Browser tests](docs/playwright-e2e.md) · [Contributing](CONTRIBUTING.md)

Built upon [hanydd/BilibiliSponsorBlock](https://github.com/hanydd/BilibiliSponsorBlock) and [SponsorBlock](https://github.com/ajayyy/SponsorBlock), independently maintained by the community.
[GPL-3.0](LICENSE) · [Worker License](worker/LICENSE) · [Data License](https://bsbc.pages.dev/l) · [Roadmap](ROADMAP.md) · [Compatibility](COMPATIBILITY.md)

[ch]: https://bsbc.pages.dev/ch
[edge]: https://microsoftedge.microsoft.com/addons/detail/pchlimppjijogdbbpchdecmjkkhedlpb
[fx]: https://bsbc.pages.dev/fx
[release]: https://github.com/yingluom/BilibiliSponsorBlock/releases/latest
[previous]: https://github.com/yingluom/BilibiliSponsorBlock/releases/tag/community-1.0.7.3
[chrome]: https://yingluom.github.io/d/
[demo]: https://bsbc.pages.dev/v
[speedtest]: https://yingluom.github.io/en/n/
[archive]: https://github.com/yingluom/BilibiliSponsorBlock/releases/tag/data-2026-12-12
[mirror]: docs/local-mirror.md
[privacy]: https://yingluom.github.io/en/privacy/
[report]: https://bsbc.pages.dev/f
[issues]: https://github.com/yingluom/BilibiliSponsorBlock/issues
