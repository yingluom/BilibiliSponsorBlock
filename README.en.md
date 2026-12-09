<p align="center">
  <img src="public/icons/IconSponsorBlocker256px.png" width="108" height="108" alt="BilibiliSponsorBlock Community" />
</p>

<h1 align="center">BilibiliSponsorBlock Community</h1>

<p align="center">
  Skip crowd-sourced sponsors, intros, outros, and reminders on Bilibili — with per-category rules, fast-forward, mute, and one-click undo.
</p>

<p align="center">
  <a href="https://chromewebstore.google.com/detail/jknlpoolafhfiiokeflifkdkdpngmbbe"><img src="https://img.shields.io/badge/Chrome%20Web%20Store-Add%20to%20Chrome-215e50?style=flat-square&logo=googlechrome&logoColor=white" alt="Chrome Web Store" /></a>
  <a href="https://github.com/yingluom/BilibiliSponsorBlock/releases/latest"><img src="https://img.shields.io/github/v/release/yingluom/BilibiliSponsorBlock?style=flat-square&label=Release&color=316c60" alt="Latest Release" /></a>
  <a href="https://github.com/yingluom/BilibiliSponsorBlock/actions/workflows/ci.yml"><img src="https://img.shields.io/github/actions/workflow/status/yingluom/BilibiliSponsorBlock/ci.yml?branch=community-maintained&style=flat-square&label=CI" alt="CI Status" /></a>
  <a href="LICENSE"><img src="https://img.shields.io/github/license/yingluom/BilibiliSponsorBlock?style=flat-square" alt="GPL-3.0" /></a>
  <a href="https://t.me/bilibiliadskip"><img src="https://img.shields.io/badge/Telegram-@bilibiliadskip-2CA5E0?style=flat-square&logo=telegram&logoColor=white" alt="Telegram Channel" /></a>
</p>

<p align="center">
  <a href="README.md">简体中文</a> · <a href="README.zh-TW.md">繁體中文</a> · <b>English</b> · <a href="README.ja.md">日本語</a>
</p>

<p align="center">
  <a href="https://yingluom.github.io/en/">Website</a> ·
  <a href="https://yingluom.github.io/v">Try a video</a> ·
  <a href="https://yingluom.github.io/en/c/">Community data</a> ·
  <a href="https://yingluom.github.io/s">Leaderboard</a> ·
  <a href="https://yingluom.github.io/en/n/">Node speedtest</a> ·
  <a href="https://yingluom.github.io/en/u/">Service status</a> ·
  <a href="https://yingluom.github.io/f">Report an issue</a>
</p>

---

## 1. Key Features

- **Per-category segment control**: Customize playback actions and timeline colors for sponsors, self-promotion, interaction reminders, intros, outros, highlights, padding, and filler.
- **Flexible skipping**: Replace hard skips with fast-forward (`2×`, `3×`, etc.), show a manual skip button, or mute audio during marked parts.
- **Channel allowlist**: Allowlist any creator directly from the popup so their videos play untouched.
- **Submit, vote, and link reuploads**: Mark start/end times and preview right in the player, vote or fix categories from skip notices, and link reuploads to existing YouTube SponsorBlock segments.
- **Built-in node speedtest & local cache**: Benchmark nodes directly from your browser, automatically fall back across mirrors or a 1-hour local part cache, or run your own read-only LAN/NAS mirror.

---

## 2. Install and Update

| Channel | First install | Updates |
| --- | --- | --- |
| **[Chrome Web Store][store]** (Recommended) | Click **Add to Chrome**, confirm, and refresh open Bilibili tabs. | Chrome delivers updates automatically. |
| **[Chrome offline ZIP][chrome]** | Extract `Chrome-community-stats.zip` to a **permanent folder**. In `chrome://extensions`, turn on **Developer mode**, click **Load unpacked**, and select the folder containing `manifest.json`. | Update notices appear in the popup and Settings. Extract the new ZIP **over the same folder**, click **Reload** on the existing card in `chrome://extensions`, and refresh your video tabs. |
| **[Firefox desktop test build][release]** | Download `Firefox-BilibiliSponsorBlock-Community-*.zip`, open `about:debugging#/runtime/this-firefox` in desktop Firefox 140+, and click **Load Temporary Add-on**. | Temporary add-ons unload when Firefox closes. Store review status is tracked on Mozilla AMO. |

> **Tips**:
> - Keep the same unpacked folder when updating a ZIP so your settings, allowlist, and community identity stay intact.
> - If both the Store and ZIP editions are installed, keep only **one** enabled at a time.
> - See [Compatibility](COMPATIBILITY.md) for Edge, Safari, and mobile browser status.

---

## 3. Quick Start & Preview

1. **Try the sample video**: Open the [sample marked video][demo] (playback starts at `0:47`). With default settings, it jumps from around `0:51` to `1:05` (overlapping sponsor entries show a single notice).
2. **Watch it in action**: [Screen recording (MP4, ~10.4 MiB)](https://yingluom.github.io/demo.mp4) · [Local file in repo](docs/media/demo.mp4)

### Player Popup

<img src="docs/media/popup.png" alt="Extension popup showing segment timestamps, channel allowlist toggle, and settings" width="320">

Click the extension icon or player button to toggle skipping, allowlist the channel, vote/hide/skip individual segments, or open **My contributions** and the contribution calendar.

### Segment Rules & Settings

[![Settings page showing the per-category skip rules and timeline colors](docs/media/settings.png)](docs/media/settings.png)

Open **Settings → Playback → Segment settings** to configure per-category actions and colors. Expand any category description for examples; all changes save automatically.

### Common Actions

| Goal | Where to go |
| --- | --- |
| Adjust skip mode, fast-forward speed, or minimum duration | Extension **Settings → Playback** or the popup |
| Undo a skip or inspect segments on the current video | Skip notice, player timeline, or popup segment list |
| Submit a new segment, vote, or fix a category | Player submit controls, skip notice, or popup |
| View your submission history and contribution calendar | **My contributions** in the popup or Settings sidebar |
| Link a reupload to a YouTube source | Reupload link button next to the video description |
| Switch UI language (`zh-CN` / `zh-TW` / `en` / `ja`) | Settings sidebar → **Extension language** |

---

## 4. Node Speedtest & Self-Hosted LAN / NAS Mirror

- **Public node speedtest**: Visit the [node speedtest page][speedtest] to measure `/api/ready` and real lookup latency straight from your browser, copy the fastest URL, or export latency-sorted JSON.
- **In-extension comparison**: Go to **Settings → Advanced → Server nodes → Compare nodes** and click **Set as primary** on the fastest verified node.
- **Local / LAN / NAS read-only mirror**: Download the [anonymous segment snapshot][archive] and run from the repository root:
  ```sh
  python scripts/local_mirror.py "public-skip-segments-2026-11-22.zip"
  ```
  Add `--host 0.0.0.0 --port 8765` to share on your LAN or NAS (`http://<LAN-IP>:8765/readonly`). See [docs/local-mirror.md](docs/local-mirror.md) for supported endpoints.

---

## 5. Community Data, Leaderboard & Channel

- **[Community data][stats-site]**: Live totals for indexed segments, contributors, reported skips, minutes saved, 7/14-day trends, and category shares.
- **[Leaderboard][stats]**: Sort contributors by submissions, time saved, upvotes, skips, or linked reuploads, and filter by category.
- **[Service status][status]**: Live browser connectivity checks plus scheduled monitoring history.
- **[Telegram channel](https://t.me/bilibiliadskip)**: Release announcements and community maintenance updates.

---

## 6. Troubleshooting & Privacy

- **Reloaded ZIP still shows the old version?** Open **Details** on the extension card in `chrome://extensions` and verify the loaded path matches the exact folder you extracted into (containing `manifest.json` directly, without an extra nested folder).
- **Moving to another browser or PC?** Under **Settings → Backup**, export your primary settings (`BilibiliSponsorBlockConfig_*.json`, which now includes your community identity and display name), and optionally export **Other data** for unsubmitted drafts. Importing into the new setup restores your contributions and identity.
- **Demo works, another video does not skip?** Verify the main toggle is on, the sponsor category is set to auto-skip, and the channel isn't allowlisted. If the demo works, the video part likely has no segments yet.
- **Network or rate-limit fallback**: Up to 1 hour of recently fetched part markers are cached locally by default and can be managed or disabled in **Settings → Advanced**.
- **Privacy & data license**: Lookups send only the BV ID and video part (plus public source ID and duration for reuploads). Submissions and votes use a locally generated random community ID digest. Restored historical segments contain only `BV / CID / start / end / category` under CC BY-NC-SA 4.0, with zero legacy user profiles migrated. See [Privacy][privacy].

When filing an [issue][issues], include browser & extension version, BV ID & part, and reproduction steps (never share cookies or tokens).

---

## 7. Build from Source & Licenses

Requires **Node.js 20+** (and Python 3 for mirror unit tests):

```sh
npm ci
npm run build:chrome   # Outputs to dist/
npm test               # Build + Jest unit tests
npm run lint           # ESLint
```

Release builds for Chrome, Edge, and Firefox ship with source archives and `SHA256SUMS.txt` on [Releases][release]. Client ([src/](src/)), server ([worker/](worker/)), and website ([site/](site/)) sources are open for inspection.

Independently maintained by the community, building on [hanydd/BilibiliSponsorBlock](https://github.com/hanydd/BilibiliSponsorBlock) and [SponsorBlock](https://github.com/ajayyy/SponsorBlock).

[Client GPL-3.0](LICENSE) · [Worker License](worker/LICENSE) · [Data & Attribution](https://yingluom.github.io/l) · [Roadmap](ROADMAP.md) · [Compatibility](COMPATIBILITY.md)

[store]: https://chromewebstore.google.com/detail/jknlpoolafhfiiokeflifkdkdpngmbbe
[release]: https://yingluom.github.io/r
[chrome]: https://yingluom.github.io/d
[demo]: https://yingluom.github.io/v
[stats]: https://yingluom.github.io/s
[stats-site]: https://yingluom.github.io/en/c/
[site]: https://yingluom.github.io/en/
[status]: https://yingluom.github.io/en/u/
[speedtest]: https://yingluom.github.io/en/n/
[issues]: https://yingluom.github.io/f
[archive]: https://yingluom.github.io/a/
[privacy]: https://yingluom.github.io/en/privacy/
