# 三大浏览器商店上架与更新文案（v1.0.7.1）

本文档整理了 **Chrome Web Store**、**Mozilla Firefox Add-ons (AMO)** 与 **Microsoft Edge Add-ons** 可直接复制粘贴的商店介绍、一句话简介、1.0.7.1 更新说明、隐私声明及截图清单。

---

## 1. 名称与一句话简介

- **中文名称**：空降助手 · 社区版
- **英文名称**：BilibiliSponsorBlock Community
- **中文一句话简介（≤ 132 字符）**：
  自动跳过 B 站视频里的赞助广告、片头片尾与三连提醒，支持倍速快进、按 UP 主设置固定片头片尾与一键撤销。
- **英文一句话简介（≤ 132 chars）**：
  Automatically skip sponsors, intros, outros, and reminders on Bilibili, with fast-forward playback, per-uploader rules, and undo.

---

## 2. 中文完整介绍（Chrome / Edge / Firefox 中文区通用）

空降助手 · 社区版是一款开源的 B 站视频片段标注与跳过扩展（独立社区维护，基于 SponsorBlock）。安装后，看视频时会自动读取社区提交的时间点并跳过或倍速快进对应片段；没有标注的视频照常播放。

**核心功能：**
- **多类别精准处理**：分别控制赞助广告、无偿推广、三连互动提醒、片头/片尾动画、精彩时刻等类别的处理方式（自动跳过、倍速快进、手动跳过或仅进度条提示）与显示颜色。
- **按 UP 主自定义片头/片尾**：在播放器弹窗或设置页中一键为常看的 UP 主设置固定跳过的片头、片尾秒数，仅保存在本机，不上报公共统计。
- **误跳一键撤销与共同纠错**：跳过后可通过提示条或 `Enter` 键随时撤回片段开头，并支持投票点赞、调整起止时间、修正分类和提交新标注。
- **搬运视频原片同步**：识别视频简介中的唯一 YouTube 链接，并在核对分 P 与时长一致后同步原站时间点。
- **多节点测速与本机/NAS 镜像**：支持批量导入多行或 `.json` 节点清单，并支持接入局域网或本机只读历史库；断网时自动启用 1 小时本机分 P 缓存兜底。
- **四语界面与个人统计**：内置简体中文、繁體中文、English、日本語即时切换，可在弹窗进入「我的贡献」查看提交历史与节省时长。

**官网与短链：** https://bsbc.pages.dev/
**反馈问题：** https://bsbc.pages.dev/f

---

## 3. English Description (Chrome / Edge / Firefox)

BilibiliSponsorBlock Community is an open-source, community-maintained extension that automatically skips sponsored segments, intros, outros, and interaction prompts on Bilibili—with fast-forward playback, per-uploader rules, and instant undo.

**Key Features:**
- **Per-Category Playback Actions**: Configure auto-skip, speed-up fast-forward, manual skip, or timeline-only highlights with customizable colors.
- **Per-Uploader Intro / Outro Rules**: Set fixed intro/outro skip durations for specific channels straight from the popup or Settings—saved strictly locally with zero telemetry.
- **Instant Undo & Voting**: Press `Enter` or click Undo to jump back to segment start; vote, trim timestamps, fix categories, or submit new segments.
- **YouTube Reupload Sync**: Matches verified YouTube IDs in video descriptions after checking part index and duration.
- **Batch Server Import & Local Mirror**: Import mirror URL lists or `.json` feeds, run latency tests, or connect a self-hosted read-only NAS mirror; includes a 1-hour local offline fallback cache.
- **4 Languages & Personal Stats**: Instant switching across 简体中文, 繁體中文, English, and 日本語, plus personal contribution history and calendar views.

**Website:** https://bsbc.pages.dev/en/
**Support & Issues:** https://bsbc.pages.dev/f

---

## 4. `v1.0.7.1` 版本更新日志（Release Notes）

- 新增按 UP 主固定跳过片头/片尾规则（弹窗快捷调节 + 设置页批量管理，仅存本地不上报）。
- 新增服务器节点批量导入（支持多行/逗号分隔、JSON 数组、`.json` 订阅及局域网 HTTP 镜像）。
- 扩展弹窗、设置页、贡献页及官网采用统一浅/深双主题界面与短链入口（`https://bsbc.pages.dev`）。
- 商店版支持自动识别来源（Chrome / Firefox AMO / Edge），ZIP 版支持更新频率设置与单版本忽略。
- 修复正常命中 5 分钟本地缓存时弹窗误报「服务暂时不可用」、多语言区 UP 主 UID 解析与 `auto` 日语兜底问题。

---

## 5. 隐私权限说明（各商店审核问卷填写参考）

- **播放查询**：仅发送当前视频 BV 号与分 P（搬运视频绑定查询附公开来源编号与播放器时长）。
- **个人规则与离线缓存**：UP 主自定义片头/片尾规则与 1 小时分 P 缓存仅存本地，从不发送至服务器。
- **跳过计数统计**：仅发送片段编号、不含用户身份标识，且可在设置中关闭。
- **无第三方广告或追踪**：不收集浏览器历史、Cookies 或账号登录凭据。

---

## 6. 对应安装包与上传截图（`D:\BilibiliSponsorBlock-Community\store-packages-1.0.7.1\`）

- Chrome Web Store：`Chrome-BilibiliSponsorBlock-Community-1.0.7.1.zip`
- Firefox AMO：`Firefox-BilibiliSponsorBlock-Community-1.0.7.1.zip` + `Source-BilibiliSponsorBlock-Community-1.0.7.1.zip`（GUID 保持 `bilibili-sponsorblock-community@yingluom.github.io`）
- Microsoft Edge Add-ons：`Edge-BilibiliSponsorBlock-Community-1.0.7.1.zip`
- 商店配图（`screenshots/` 目录）：`skip-notice.png`、`popup.png`、`settings.png`、`website.png`
