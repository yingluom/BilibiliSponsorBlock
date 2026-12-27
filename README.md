<p align="center">
  <a href="https://yingluom.github.io/#install" title="安装扩展"><img src="public/icons/IconSponsorBlocker256px.png" width="72" height="72" alt="空降助手 · 社区版" /></a>
</p>

<h1 align="center">空降助手 · 社区版</h1>

<p align="center">
  在 Bilibili 自动跳过社区标注的赞助口播、片头片尾和三连提醒。<br />也可以倍速看完、按 <kbd>Enter</kbd> 撤销，或只为某个 UP 主设置固定片头。
</p>

<p align="center">
  <a href="https://chromewebstore.google.com/detail/jknlpoolafhfiiokeflifkdkdpngmbbe" title="添加至 Chrome"><img src="docs/media/chrome.png" width="24" height="24" align="middle" alt="" />&nbsp;<b>Chrome</b></a>&ensp;
  <a href="https://microsoftedge.microsoft.com/addons/detail/pchlimppjijogdbbpchdecmjkkhedlpb" title="添加至 Edge"><img src="docs/media/edge.png" width="24" height="24" align="middle" alt="" />&nbsp;<b>Edge</b></a>&ensp;
  <a href="https://addons.mozilla.org/firefox/addon/bilibilisponsorblock-community/" title="添加至 Firefox"><img src="docs/media/firefox.png" width="24" height="24" align="middle" alt="" />&nbsp;<b>Firefox</b></a>
</p>

<p align="center">
  <a href="docs/media/skip-notice.png"><img src="docs/media/skip-notice.png" alt="播放器跳过提示条" width="420" /></a>
</p>

<p align="center">
  <b><a href="https://yingluom.github.io/demo.mp4">▶ 观看操作录屏</a></b> ·
  <a href="#1-安装">安装扩展</a> ·
  <a href="https://yingluom.github.io/">官网</a> ·
  <a href="#5-参与贡献">参与贡献</a> ·
  <a href="https://bsbc.pages.dev/f">反馈问题</a>
</p>

<p align="center">
  <b>简体中文</b> · <a href="README.zh-TW.md">繁體中文</a> · <a href="README.en.md">English</a> · <a href="README.ja.md">日本語</a>
</p>

## 1. 安装

| 浏览器 | 商店安装 · 自动更新 | 手动安装（桌面） |
| --- | --- | --- |
| **Chrome** | [**添加至 Chrome**][ch] | [Chrome ZIP][chrome] |
| **Edge** | [**添加至 Edge**][edge] | [Edge ZIP][edgezip] |
| **Firefox** | [**添加至 Firefox**][fx] | 推荐商店版，GitHub ZIP 仅供测试 |

[版本、源码与校验文件](https://yingluom.github.io/r/) · [旧版备份与迁移](#恢复社区身份和跳过记录) · [隐私说明][privacy]

- **商店版**　各商店审核进度独立。浏览器会在对应版本上架后自动更新，GitHub 发布不会直接推送到商店。Firefox 需桌面版 140+ 或 Android 142+。
- **首次安装 ZIP**　从上表或[本仓库的发布页][release]下载，按 `SHA256SUMS.txt` 核对文件。解压到固定目录，在 `chrome://extensions` 或 `edge://extensions` 开启开发者模式，加载含 `manifest.json` 的文件夹。
- **更新 ZIP**　先备份，保留原扩展。下载与原安装包类型一致的 ZIP，解压覆盖原目录，点「重新加载」并刷新视频页。每天或每周检查只提供下载链接，也可关闭提醒。

**在 Edge 里看到 Chrome 链接？** 从 Chrome 应用商店安装的副本仍跟随原商店。使用 [1.0.7.3][previous] 的 Edge ZIP 时，请手动选 [Edge ZIP][edgezip]。1.0.8 起，Edge 商店版指向 Microsoft Edge 加载项，Edge ZIP 在「检查更新」中只提供 Edge 包。

移动端可参考独立维护的 [yzhao-iop/PiliPlus](https://github.com/yzhao-iop/PiliPlus)，该客户端已接入社区接口。

---

## 2. 界面与功能

### 1.0.8 亮点

- **切换视频**　切换合集或分 P 后重新查找片段。修复国际版布局隐藏侧栏的问题。侧栏加载超时可重试、关闭，或直接从浏览器工具栏打开。
- **搬运视频**　简介里只有一个 YouTube 来源时，点「从简介填入」。核对来源和分 P 后再提交，填入本身不会公开关联。绑定后可手动刷新片段。
- **标注与设置**　提交菜单可离线查阅 12 类标注说明，返回后保留草稿。设置页支持本机搜索，用 ↑ ↓ 选择、Enter 跳转、Esc 关闭。修复 Firefox 贡献授权按钮无响应。
- **备份与离线数据**　社区身份与个人跳过记录可分开恢复。导入离线标注时显示去重数量，遇到格式错误会指出首个问题行并保留原数据。

<p>
  <a href="https://yingluom.github.io/c/">社区数据</a> ·
  <a href="https://bsbc.pages.dev/s">贡献排行</a> ·
  <a href="https://yingluom.github.io/n/">节点测速</a> ·
  <a href="https://yingluom.github.io/u/">服务状态</a>
</p>

安装后打开[试播视频][demo]。从 `0:47` 开始播放，默认设置下约 `0:51` 会跳至 `1:05`。想回看刚才的内容，趁提示条还在时按 `Enter`。也可以查看[仓库内的录屏](docs/media/demo.mp4)。

- **跳过提示条**显示片段分类和倒计时。时间不准时，可以投票或微调起止点。
- 在**弹窗**查看当前视频的片段。展开「UP 片头 / 片尾」设置该 UP 主的固定跳过秒数。规则只存本地，不计入社区统计。
  <p><img src="docs/media/popup.png" alt="扩展弹窗与 UP 主片头片尾快捷设置" width="340" /></p>
- **设置页**可按片段类型选择自动跳过、倍速播放或手动跳过，调整进度条颜色，管理 UP 主规则、白名单和搬运绑定。
  [![扩展设置页](docs/media/settings.png)](docs/media/settings.png)
- [社区数据](https://yingluom.github.io/c/)显示今日和累计数据。切换 7 天或 14 天和统计指标后，复制地址栏链接即可分享当前趋势。片段、跳过次数和节省时间按区间合计，提交者按有记录的日期计算日均。导出每日 CSV 时，缺测日留空。
- [服务状态](https://yingluom.github.io/u/)区分本机网络与过去 24 小时的 48 个自检时段。有异常或缺测时，可展开记录并勾选「仅看异常和缺测」。
  [![项目官网](docs/media/website.png)](docs/media/website.png)

---

## 3. 离线标注与节点测速

[下载离线标注包](https://yingluom.github.io/data/) · [备用站](https://bsbc.pages.dev/data/) · [来源与校验文件][archive]

快照收录 2026-12-12 的 389,978 条匿名标注。服务中断或限流时可用，视频仍需联网。线上正常返回空列表时，以线上结果为准。

- **1.0.8 正式版**　下载 ZIP，在「设置 → 实验功能 → 缓存管理」中点「导入 ZIP / CSV」。已有自定义标注请先导出备份。
- **开发分支**　点「获取并校验」后，扩展下载并核对 SHA-256，失败时尝试备用站。仍可手动导入。弹窗可展开查看折叠的同类近似片段。
- **选择节点**　[测速页][speedtest]打开时只测主站。本机和自定义节点需手动测速，地址由你选择是否记住。在「设置 → 其他」导入多行网址或 JSON 清单。自建服务见[本地镜像指南][mirror]，Firefox 自定义节点需使用 HTTPS。

---

## 4. 常见问题与隐私

- **Firefox 提交失败？** 如果提示未授权，请在弹窗或设置中启用社区贡献。旧版授权后仍可能误报 502，请升级到 1.0.7.3 或更新版本并刷新视频页。若已授权仍报错，请附浏览器和扩展版本、错误码及复现步骤[反馈问题][report]。
- **点了重新加载，版本号没变？** 这个按钮只能重读本地文件。在 `chrome://extensions` 或 `edge://extensions` 的「详细信息」中核对加载路径，确认新版 `manifest.json` 已覆盖到这一层。
- **[隐私说明][privacy]**　查询使用 BV 号和分 P 标识。搬运匹配还可能发送来源视频编号和时长。投票或投稿会用到社区身份。可在设置关闭跳过统计上报。

### 恢复社区身份和跳过记录

换设备或从 ZIP 改用商店版后，先保留能看到原贡献的那份扩展。1.0.8 起，在目标设备打开「设置 → 备份/恢复 → 跨设备迁移」，先备份当前数据，再点「检查备份文件」。文件检查在本机完成。

| 原设备版本 | 从原设备导出什么 |
| --- | --- |
| 1.0.6 | 在「导入/导出所有其他数据」保存 `OtherData`。主配置 `Config` 不含社区身份，仍可检查个人跳过记录。 |
| 1.0.7 起 | 在仍保有旧身份的设备上重新导出 `Config` 或 `OtherData`。 |
| 1.0.8 起 | 只迁移身份可选「导出社区身份」。专用 `Identity` 文件不含个人跳过记录。 |

- **找回提交数和帮助他人的统计**　两端选同一社区服务器。核对备份与原设备的身份核对码后，选「仅恢复社区身份」，再点「刷新社区统计」。若提示身份一致，直接刷新即可。恢复会替换当前服务器的身份和本地昵称，两个身份的贡献不会合并。
- **找回自己的跳过次数和节省时间**　检查原设备的 `Config`，选择「仅恢复跳过记录」。确认后用备份值覆盖现有数字，不会累加。

**请把备份留给自己。** 昵称、核对码和旧版用户 ID 都无法代替缺失的社区身份。请勿在 Issue 或聊天中发送身份文件、设置备份、复制出的配置、核对码或 Cookie。

---

## 5. 参与贡献

- **补充标注**　遇到没人标过的口播，在播放器里标出起止时间，选好分类，预览后再提交。已有标注可以直接投票。
- **反馈问题**　先看[已有问题][issues]。如果需要[新建 Issue][report]，请附浏览器、扩展版本、复现步骤和相关 BV 号、分 P、时间点。请勿公开社区身份、备份文件或未打码的截图。
- **改进项目**　可以从修正一处翻译、补一个测试或完善安装说明开始。请向本仓库的 `community-maintained` 分支提交 PR。

如果它帮你省下了时间，欢迎点个 **Star**，方便下次找到这里。

## 6. 构建与致谢

使用 Node.js 20 或更新版本和 Python 3。CI 使用 Node.js 24。`npm test` 会先构建 Chrome 版，再运行单元测试。

```sh
npm ci
npm test
```

[社区查询 API](docs/community-api.md) · [服务端](worker/README.md) · [浏览器测试](docs/playwright-e2e.md) · [贡献指南](CONTRIBUTING.md)

基于 [hanydd/BilibiliSponsorBlock](https://github.com/hanydd/BilibiliSponsorBlock) 与 [SponsorBlock](https://github.com/ajayyy/SponsorBlock) 开发，按独立社区版维护。
[GPL-3.0](LICENSE) · [服务端协议](worker/LICENSE) · [数据许可](https://bsbc.pages.dev/l) · [维护清单](ROADMAP.md) · [兼容性](COMPATIBILITY.md) · [浏览器图标](https://github.com/alrra/browser-logos/tree/58881b84c4d73adc03c06fa2c275a7abee02d935/src)

[ch]: https://chromewebstore.google.com/detail/jknlpoolafhfiiokeflifkdkdpngmbbe
[edge]: https://microsoftedge.microsoft.com/addons/detail/pchlimppjijogdbbpchdecmjkkhedlpb
[fx]: https://addons.mozilla.org/firefox/addon/bilibilisponsorblock-community/
[release]: https://github.com/yingluom/BilibiliSponsorBlock/releases/latest
[previous]: https://github.com/yingluom/BilibiliSponsorBlock/releases/tag/community-1.0.7.3
[chrome]: https://yingluom.github.io/d/
[edgezip]: https://yingluom.github.io/ez/
[demo]: https://bsbc.pages.dev/v
[speedtest]: https://yingluom.github.io/n/
[archive]: https://github.com/yingluom/BilibiliSponsorBlock/releases/tag/data-2026-12-12
[mirror]: docs/local-mirror.md
[privacy]: https://yingluom.github.io/p/
[report]: https://bsbc.pages.dev/f
[issues]: https://github.com/yingluom/BilibiliSponsorBlock/issues
