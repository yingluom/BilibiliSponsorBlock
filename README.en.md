<p align="center">
  <a href="https://yingluom.github.io/en/#install" title="Install"><img src="public/icons/IconSponsorBlocker256px.png" width="72" height="72" alt="BilibiliSponsorBlock Community" /></a>
</p>

<h1 align="center">BilibiliSponsorBlock · Community</h1>

<p align="center">
  Skip sponsors, intros, credits and calls to subscribe on Bilibili using community timestamps.<br />Fast-forward instead, press <kbd>Enter</kbd> to undo a skip, or set a fixed intro for a favorite creator.
</p>

<p align="center">
  <a href="https://chromewebstore.google.com/detail/jknlpoolafhfiiokeflifkdkdpngmbbe" title="Add to Chrome"><img src="docs/media/chrome.png" width="24" height="24" align="middle" alt="" />&nbsp;<b>Chrome</b></a>&ensp;
  <a href="https://microsoftedge.microsoft.com/addons/detail/pchlimppjijogdbbpchdecmjkkhedlpb" title="Add to Edge"><img src="docs/media/edge.png" width="24" height="24" align="middle" alt="" />&nbsp;<b>Edge</b></a>&ensp;
  <a href="https://addons.mozilla.org/firefox/addon/bilibilisponsorblock-community/" title="Add to Firefox"><img src="docs/media/firefox.png" width="24" height="24" align="middle" alt="" />&nbsp;<b>Firefox</b></a>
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

| Browser | Store install · automatic updates | Manual install (desktop) |
| --- | --- | --- |
| **Chrome** | [**Add to Chrome**][ch] | [Chrome ZIP][chrome] |
| **Edge** | [**Add to Edge**][edge] | [Edge ZIP][edgezip] |
| **Firefox** | [**Add to Firefox**][fx] | Use the store. The GitHub ZIP is for tests only. |

[Releases, source and checksums](https://yingluom.github.io/r/) · [Moving from an older version](#restore-your-identity-and-skip-totals) · [Privacy][privacy]

- **Store installs** update through the browser after each store approves and publishes its version. A GitHub release alone won’t update them. Firefox requires desktop 140+ or Android 142+.
- **First ZIP install** · Download from the table or [this repository’s releases][release]. Verify the file against `SHA256SUMS.txt` and extract it to a permanent folder. Enable Developer mode at `chrome://extensions` or `edge://extensions` and load the folder containing `manifest.json`.
- **ZIP updates** · Back up your data and keep the extension installed. Choose the **same package type** you installed, extract over the existing files, select **Reload** and refresh the video page. Daily or weekly checks provide a download link. You can turn reminders off.

**Seeing a Chrome link in Edge?** A copy installed from the Chrome Web Store still uses that store. If you installed the [1.0.7.3][previous] Edge ZIP, download the [Edge ZIP][edgezip] manually. Starting with 1.0.8, the Microsoft store build links to Edge Add-ons and **Check for updates** in the Edge ZIP offers only Edge packages.

For mobile, the independently maintained [yzhao-iop/PiliPlus](https://github.com/yzhao-iop/PiliPlus) client supports the community API.

---

## 2. UI & Features

### What’s new in 1.0.8

- **Playback** · Switching episodes or parts loads the corresponding segments. The sidebar is visible again in the international layout. If loading times out, retry, close it or open the extension from the browser toolbar.
- **Reuploads** · Select **Use description** when the description contains a single YouTube source. Check the source and part before submitting. Filling in the field alone keeps the link private. Once linked, you can refresh segments manually.
- **Contributions and settings** · Read all 12 category descriptions offline without losing your draft. Search settings locally with ↑ ↓ to select, Enter to jump and Esc to close. The Firefox contribution permission button responds again.
- **Backups and offline data** · Restore your community identity and personal skip totals separately. Offline imports show how many duplicates were dropped. If a row is invalid, the importer identifies the first error and keeps your existing data.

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
- [Service status](https://yingluom.github.io/en/u/) separates your connection from 48 half-hour checks over the past day. If any checks failed or are missing, expand the history and select **Only failed or missing checks**.
  [![Project website](docs/media/website.png)](docs/media/website.png)

---

## 3. Offline segments and node speed tests

[Download the offline ZIP](https://yingluom.github.io/en/data/) · [Backup site](https://bsbc.pages.dev/data/) · [Source and checksums][archive]

The 2026-12-12 snapshot contains 389,978 anonymous segments. It covers service outages and rate limits. Video playback still requires a connection. A valid empty response from the live service takes precedence.

- **1.0.8 release** · Download the ZIP, then choose **Settings → Experiments → Manage cache → Import ZIP / CSV**. Export any custom data first.
- **Development branch** · Select **Download & verify** to fetch the ZIP and verify its SHA-256. The extension tries the backup site if needed. Manual import is still available. In the popup, expand grouped segments to inspect near-duplicates in the same category.
- **Nodes** · The [speed test][speedtest] checks only the primary server on load. Test local or custom nodes on request and choose whether to save their URLs. Import one URL per line or a JSON list in **Settings → Advanced**. See the [local mirror guide][mirror] for self-hosting. Firefox requires HTTPS for custom servers.

---

## 4. Troubleshooting & Privacy

- **Cannot submit in Firefox?** If prompted, enable community contributions in the popup or Settings. Older versions can report 502 even after approval. Update to 1.0.7.3 or later and reload the video. If this persists, [report the issue][report] with browser and extension versions, error code and steps to reproduce.
- **Still on the old version after Reload?** This button only rereads local files. Open **Details** at `chrome://extensions` or `edge://extensions` and check that the new `manifest.json` is in the loaded folder.
- **[Privacy][privacy]** · Lookups use the video and part IDs. Reupload matching may also send the source video ID and duration. Votes and submissions use your community identity. You can disable skip reporting in Settings.

### Restore your identity and skip totals

When moving to a new device or switching from a ZIP to a store install, keep the copy that still shows your contributions. In 1.0.8 or later, open **Settings → Backup → Move to another device** on the destination. Back up its current data, then select **Check backup file**. The file is checked locally.

| Original version | What to export on the original device |
| --- | --- |
| 1.0.6 | Save `OtherData` for your community identity. The main `Config` file can contain your personal skip totals but lacks your identity. |
| 1.0.7 and later | Export a fresh `Config` or `OtherData` from the device that still has your identity. |
| 1.0.8 and later | Choose **Export identity** to move just the identity. The dedicated `Identity` file omits personal skip totals. |

- **Submissions and time saved for others** · Use the same community server on both devices. Compare the backup’s identity code with the original device, choose **Restore identity only**, then **Refresh contributions**. If the identity already matches, just refresh. Restoring replaces your identity and local nickname for that server. Contributions from separate identities cannot be merged.
- **Your own skips and time saved** · Check the original `Config` and choose **Restore skip totals only**. Confirming replaces current totals with the backup values without adding them together.

**Keep backups private.** A nickname, comparison code or legacy user ID cannot recover a missing identity. Never post identity files, settings backups, copied configuration, comparison codes or cookies in an issue or chat.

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
[GPL-3.0](LICENSE) · [Worker License](worker/LICENSE) · [Data License](https://bsbc.pages.dev/l) · [Roadmap](ROADMAP.md) · [Compatibility](COMPATIBILITY.md) · [Browser icons](https://github.com/alrra/browser-logos/tree/58881b84c4d73adc03c06fa2c275a7abee02d935/src)

[ch]: https://chromewebstore.google.com/detail/jknlpoolafhfiiokeflifkdkdpngmbbe
[edge]: https://microsoftedge.microsoft.com/addons/detail/pchlimppjijogdbbpchdecmjkkhedlpb
[fx]: https://addons.mozilla.org/firefox/addon/bilibilisponsorblock-community/
[release]: https://github.com/yingluom/BilibiliSponsorBlock/releases/latest
[previous]: https://github.com/yingluom/BilibiliSponsorBlock/releases/tag/community-1.0.7.3
[chrome]: https://yingluom.github.io/d/
[edgezip]: https://yingluom.github.io/ez/
[demo]: https://bsbc.pages.dev/v
[speedtest]: https://yingluom.github.io/en/n/
[archive]: https://github.com/yingluom/BilibiliSponsorBlock/releases/tag/data-2026-12-12
[mirror]: docs/local-mirror.md
[privacy]: https://yingluom.github.io/en/privacy/
[report]: https://bsbc.pages.dev/f
[issues]: https://github.com/yingluom/BilibiliSponsorBlock/issues
