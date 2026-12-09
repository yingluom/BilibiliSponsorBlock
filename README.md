**简体中文** · [繁體中文](README.zh-TW.md) · [English](README.en.md) · [日本語](README.ja.md)

# 空降助手 · 社区版

自动跳过 B 站视频里由观众标注的赞助、片头片尾和互动提醒。你可以按类别选自动跳过、手动跳过、静音或只看时间轴标记。遇到误跳，可以立即撤销。

**[添加至 Chrome](https://chromewebstore.google.com/detail/jknlpoolafhfiiokeflifkdkdpngmbbe)** · [下载稳定版][release] · [试播视频][demo] · [社区数据](https://yingluom.github.io/c/) · [服务状态][status] · [项目官网][site] · [反馈问题][issues] · [Telegram 频道](https://t.me/bilibiliadskip)
[观看实际操作录屏（MP4，约 10.4 MiB）](https://yingluom.github.io/demo.mp4) · [下载原始录屏](docs/media/demo.mp4)

## 安装与升级

[Chrome 应用商店](https://chromewebstore.google.com/detail/jknlpoolafhfiiokeflifkdkdpngmbbe)目前提供 **1.0.4**，由 Chrome 自动更新。[GitHub 发布页][release-version]提供 **1.0.6** 的手动安装包。下载时请选择下列附件，不要选 GitHub 自动生成的 `Source code`。

| 浏览器 | 安装方式 |
| --- | --- |
| Chrome 桌面版 | 下载 [`Chrome-community-stats.zip`][chrome] 并解压到固定目录。在 `chrome://extensions` 开启「开发者模式」，点「加载已解压的扩展程序」，选择直接包含 `manifest.json` 的目录。 |
| Edge 桌面版 | 从[发布页][release-version]下载 `Edge-BilibiliSponsorBlock-Community-1.0.6.zip` 并解压。在 `edge://extensions` 开启「开发人员模式」后加载包含 `manifest.json` 的目录。[Edge 商店提交已暂停][edge-store]。 |
| Firefox 桌面版（140+） | 日常使用请从 [Mozilla 附加组件商店](https://addons.mozilla.org/en-US/firefox/addon/bilibilisponsorblock-community/) 安装（目前为 0.18.0）。GitHub [1.0.6 ZIP][release-version] 是未签名测试包，只能通过 `about:debugging#/runtime/this-firefox` 临时加载；重启后需重新加载。两个渠道的版本号不同，商店版不含此 PR 的备份修复。 |
| Safari、Firefox Android | Safari 仅供[开发测试](CONTRIBUTING.md)，Firefox Android 尚未验证。另见[兼容性说明](COMPATIBILITY.md)。 |

**更新 Chrome 或 Edge 的 ZIP 版：** 用新附件解压的文件覆盖原目录，在原扩展卡片上点「重新加载」，核对卡片上的版本号，再刷新已打开的 B 站标签页。无需先卸载；如果同时装了商店版和 ZIP 版，只启用一个。仍显示旧版本时，请在扩展卡片「详细信息」中核对加载路径。播放器弹窗可提示新版，也可在设置中手动检查。

## 先试播，再按需调整

在设置页选择「行为 → 片段设置」，先选处理方式，再按需展开类别说明。官网统计页可以切换最近 7 天或 14 天，展开每日明细查看具体数值。

打开[试播视频][demo]，从 47 秒播放。默认赞助规则下，约 51 秒时会跳到约 65 秒；再点提示里的「撤销」验证能回到该片段。同一个广告时段的重叠标注只出一条跳过提示。

### 播放器弹窗

<img src="docs/media/popup.png" alt="播放器弹窗列出赞助片段的起止时间，下方是频道白名单、跳过开关和选项。" width="320">

每行是一条社区提交的标注。截图中有几条记录都从约 0:51 开始、到 1:05 结束，因此会看到相近的时间。想让某个频道照常播放，可以在弹窗把频道加入白名单。

### 设置跳过规则

[![设置页的片段规则引擎，可按类别调整跳过选项和进度条颜色](docs/media/settings.png)](docs/media/settings.png)

在「行为」→「片段设置」里逐项选择处理方式。例如，让「赞助／恰饭」自动跳过，把「无偿／自我推广」设为手动跳过。想快速看完广告，可以打开「将跳过替换为倍速快进」并选择倍速。修改会自动保存。点击上图可看原尺寸。

### 常用操作

| 你想做什么 | 在哪里操作 |
| --- | --- |
| 调整跳过方式、最低时长或频道例外 | 扩展设置和播放器弹窗 |
| 查看原始片段或撤销刚才的跳过 | 播放器时间轴、弹窗片段列表和跳过通知 |
| 提交片段、投票或纠正分类 | 播放器的标注按钮和片段提示。提交前可预览区间。 |
| 查看个人贡献和社区排行 | 「我的贡献」页面和[社区排行][stats] |
| 为搬运视频关联 YouTube 原片 | 在简介旁提交唯一匹配的原片链接，匹配该分 P 与播放时长后才应用。 |
| 区分没有标注和服务故障 | 打开播放器弹窗。限流或故障时可沿用本机一小时内保存的同一分 P 标注。 |

## 社区统计与服务状态

- [社区数据](https://yingluom.github.io/c/)展示收录片段、提交者、上报跳过次数和节省时间。可按 7 天或 14 天查看趋势和逐日明细；没有采集记录的日期显示「—」。
- [贡献排行][stats]支持按提交、节省时间、跳过次数等指标排序，也可以按片段分类筛选。「我的贡献」里可单独查看自己的提交和贡献日历。
- [服务状态][status]会从当前网络检查服务就绪、视频标注读取和统计汇总。打开历史检测记录，可区分本机网络问题与监测端也能复现的异常。

## 排查和反馈

试播没有跳过时，先看扩展开关、赞助分类和频道白名单，再检查是否同时启用了旧版。试播有效、其他视频不跳时，打开弹窗查看该分 P 的标注状态。[检查服务状态][status]

反馈时注明浏览器与扩展版本、BV 号和分 P、具体现象及复现步骤。截图请先去掉个人信息。[提交问题][issues]

## 数据与开发

默认服务用视频和分 P 标识查询时间段。新贡献使用安装时生成的社区身份。近期标注缓存可关闭或清空，原始历史库和旧用户资料不随安装包提供。客户端、[服务端](worker/)和[项目网站](site/)都可检查源码。

### 换浏览器前备份社区身份

1. 在原浏览器打开扩展设置 →「备份/恢复」→「导入/导出所有其他数据」，点「保存到文件」。
2. 在新浏览器或新安装中，回到同一区域，点「从文件加载」，选中刚才的 JSON 文件。恢复后，打开「我的贡献」核对记录和昵称。

「导入/导出所有选项」保存的是普通设置，不包含社区身份。「其他数据」文件含有安装凭据，能以你的身份提交或投票，请妥善保存，不要发给他人或上传到 Issues。旧备份如果没有保留社区身份，就无法用它找回旧贡献。

### 构建和测试

使用 Node.js 20+。运行 `npm ci` 安装依赖，`npm run build:chrome` 构建到 `dist/`，`npm test` 构建后运行单元测试。浏览器测试见 [Playwright 指南](docs/playwright-e2e.md)，构建和发布流程见 [开发文档](CONTRIBUTING.md) 与 [发布说明](docs/publishing.md)。[GitHub 发布附件][release-version]包含对应源码和 `SHA256SUMS.txt`。

## 许可与署名

空降助手由社区独立维护。问题、建议和发布资料均在本仓库管理。

[客户端 GPL-3.0](LICENSE) · [社区版声明与署名](COMMUNITY-NOTICE.txt) · [商店分发许可](LICENSE-APPSTORE.txt) · [服务端许可](worker/LICENSE) · [数据来源与许可](https://yingluom.github.io/l) · [维护清单](ROADMAP.md)

[release]: https://yingluom.github.io/r
[chrome]: https://yingluom.github.io/d
[demo]: https://yingluom.github.io/v
[stats]: https://yingluom.github.io/s
[site]: https://yingluom.github.io/
[status]: https://yingluom.github.io/u
[issues]: https://yingluom.github.io/f
[release-version]: https://github.com/yingluom/BilibiliSponsorBlock/releases/tag/community-1.0.6
[edge-store]: https://github.com/yingluom/BilibiliSponsorBlock/issues/2
