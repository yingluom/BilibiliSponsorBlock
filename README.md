**简体中文** · [繁體中文](README.zh-TW.md) · [English](README.en.md) · [日本語](README.ja.md)

# 片段导航｜B 站社区版

自动跳过 B 站视频里社区标注的赞助片段。

**[下载 Chrome 扩展](https://github.com/yingluom/BilibiliSponsorBlock/releases/download/community-0.18.0-r2/Chrome-community-stats.zip)** · [源码与版本记录](https://github.com/yingluom/BilibiliSponsorBlock/releases/tag/community-0.18.0-r2) · [贡献排行](https://bili-community-segments-pilot-20261205.young-heart-7bbd.workers.dev/stats) · [项目网站](https://bsb.young-heart-7bbd.workers.dev/zh-CN)

## 安装与更新

1. 下载 **`Chrome-community-stats.zip`**，解压到一个固定目录。不要选 GitHub 自动生成的 `Source code`。
2. 在 Chrome 打开 `chrome://extensions`，开启右上角的「开发者模式」，点「加载已解压的扩展程序」。
3. 选中直接包含 `manifest.json` 的目录。如果旧版还在，只启用一个版本。不用手填服务器。

**更新：** 用新版解压文件替换原目录内容，再点扩展卡片上的「重新加载」，刷新已打开的 B 站标签页。不要删除扩展后再安装，除非你确实要重置本机设置。社区版目前不通过 Chrome 商店分发。

**检查更新（r3 起）：** 在扩展设置里点「检查更新」，可以查询本项目的 GitHub 正式版，有新版时直接下载对应的 Chrome ZIP。检查不会上传扩展设置或账号资料，也不会自动安装。扩展卡片上的「重新加载」只读取本地文件，不会从 GitHub 下载。

## 怎么用

| 功能 | 入口 |
| --- | --- |
| 自动跳过 | 正常播放；有合适标注时自动跳过。误跳可以点提示里的「取消跳过」。 |
| 提交与纠错 | 在视频播放器使用标注按钮记录起止点，选分类并预览后提交；可用跳过提示里的投票或纠错入口。 |
| 我的贡献 | 从扩展弹窗打开「我的贡献」，查看最近提交、贡献日历和社区榜单。 |
| 搬运绑定 | 在搬运视频简介区提交 YouTube 原片。简介内的来源链接需唯一匹配，分 P 和时长也要对得上。 |

[试播影视飓风《耗时2个月辗转10个机场，我们终于拍到了！》](https://www.bilibili.com/video/BV1fVySYpEtH/?t=47)。从 47 秒开始播放，默认设置下会在约 51 秒处跳至 65 秒。

标注服务限流或暂时故障时，扩展可以用本机最近一小时保存的同一分 P 标注继续跳过。弹窗会提示当前使用的是缓存，可在设置里关闭缓存。

## 没跳过怎么办？

- 检查扩展总开关、赞助分类是否设置为自动跳过，以及当前频道是否在白名单。
- 试播有效、其他视频无效，可能是该视频或分 P 还没有标注。不要为了试验随意提交时间点。
- 更新后仍异常，刷新视频页并检查是否启用了两个版本。提交 [Issue][issues] 时注明浏览器及扩展版本、BV 号和分 P、复现步骤和预期结果。请不要附 Cookie、令牌或完整浏览器日志。

[查看维护清单](ROADMAP.md) · [反馈问题][issues]

## 数据与开发

历史标注分批恢复，不迁移旧账号或旧个人排名。新贡献以本机生成的社区身份统计。仓库不包含历史原始库或生产凭据。

本地构建使用 Node.js 20+：`npm ci` → `npm run build:chrome`，产物在 `dist/`；`npm test` 运行构建与单元测试。发布页附对应源码及 `SHA256SUMS.txt`。客户端、[服务端](worker/)与[项目网站](site/)都在本仓库。

## 上游与许可

非官方社区维护版 — [hanydd/BilibiliSponsorBlock](https://github.com/hanydd/BilibiliSponsorBlock). 历史标注分批恢复，不迁移旧账号。

[GPL-3.0](LICENSE) · [Worker](worker/LICENSE) · [Data](https://bili-community-segments-pilot-20261205.young-heart-7bbd.workers.dev/license) · [SponsorBlock](https://sponsor.ajay.app/database)

[issues]: https://github.com/yingluom/BilibiliSponsorBlock/issues/new/choose
