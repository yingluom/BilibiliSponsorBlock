<p align="center">
  <img src="public/icons/IconSponsorBlocker256px.png" width="72" height="72" alt="空降助手 · 社区版" />
</p>

<h1 align="center">空降助手 · 社区版</h1>

<p align="center">
  在 Bilibili 自动跳过社区标注的赞助口播、片头片尾和三连提醒。<br />也可以倍速看完、按 <kbd>Enter</kbd> 撤销，或只为某个 UP 主设置固定片头。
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

| 浏览器 | 安装方式 | 说明与更新 |
| --- | --- | --- |
| **Chrome** | [**添加至 Chrome**][ch] | 安装后刷新已打开的 B 站页面。 |
| **Edge** | [**添加至 Edge**][edge] | 在 Microsoft Edge 加载项商店安装。 |
| **Firefox** | [**添加至 Firefox**][fx] | 桌面 140+ 与 Android 142+。GitHub 的 Firefox ZIP 仅供测试。 |

- **商店版**由浏览器在商店审核上架后自动更新。GitHub 提交代码或发布 ZIP 不会直接更新已安装的商店版。
- **首次安装 ZIP**　选择 [Chrome ZIP][chrome] 或[发布页][release]中的 `Edge-*.zip`。解压到固定目录，在 `chrome://extensions` 或 `edge://extensions` 开启开发者模式，加载含 `manifest.json` 的文件夹。
- **更新 ZIP**　设置里可选每天、每周检查或关闭提醒。请下载与原安装包匹配的 ZIP，覆盖原目录，点「重新加载」并刷新视频页。不要先卸载。使用 1.0.7.3 Edge ZIP 的用户请手动在[发布页][release]选择 `Edge-*.zip`。

[安装包、校验文件与源码](https://yingluom.github.io/r/)

移动端可参考独立维护的 [yzhao-iop/PiliPlus](https://github.com/yzhao-iop/PiliPlus)，该客户端已接入社区接口。

---

## 2. 界面与功能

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
- [服务状态](https://yingluom.github.io/u/)区分本机网络与过去 24 小时的 48 个自检时段。有异常或缺测时，可展开记录并勾选「仅看异常和缺测」。[测速页][speedtest]仅在勾选本机镜像后访问默认本地端口。
  [![项目官网](docs/media/website.png)](docs/media/website.png)

> **1.0.8 的变化**　以下改动以 [1.0.7.3][previous] 为对照。可下载版本见[发布页][release]，各商店更新时间可能不同。
>
> - 点提交菜单的「阅读指南」或分类旁的「?」，可离线查看 12 类标注说明。返回播放器时草稿仍在。
> - 绑定搬运视频时，点「从简介填入」提取简介中唯一的 YouTube 来源。填入不会自动公开关联。请核对来源和分 P，再点「提交」。绑定后可手动刷新片段。
> - 用设置页的放大镜搜索「离线」「测速」或「快捷键」。↑ ↓ 选择，Enter 跳转，Esc 关闭。搜索在本机完成。
> - 「备份/恢复」可单独恢复社区身份或跳过记录。离线包导入显示去重数量，格式错误时指出首个问题行并保留旧数据。
> - 修复切换合集时沿用上一集片段、Firefox 贡献授权按钮无响应的问题。

---

## 3. 节点测速与本地镜像

- 在「设置 → 实验功能 → 缓存管理」导入[匿名快照][archive]（2026-12-12，389,978 条）。断网或限流时自动使用。在线查询明确返回空列表时，按线上结果处理。
- 在[测速页][speedtest]比较节点延迟，或在「设置 → 其他」的服务器设置中批量导入多行网址或 JSON 清单。
- 如需本机或 NAS 只读服务，请按[本地镜像指南][mirror]启动。Firefox 自定义节点需使用 HTTPS，也可直接导入 ZIP。

---

## 4. 常见问题与隐私

- **Firefox 提交失败？** 如果提示未授权，请在弹窗或设置中启用社区贡献。旧版授权后仍可能误报 502，请升级到 1.0.7.3 或更新版本并刷新视频页。若已授权仍报错，请附浏览器和扩展版本、错误码及复现步骤[反馈问题][report]。
- **请勿分享设置备份**。备份可包含社区身份和本地昵称。需要共享标注时，只分享匿名数据包。
- **点了重新加载，版本号没变？** 这个按钮只能重读本地文件。在 `chrome://extensions` 或 `edge://extensions` 的「详细信息」中核对加载路径，确认新版 `manifest.json` 已覆盖到这一层。
- **换设备后提交数变成 0？** 先保留仍能显示贡献的那份扩展。1.0.6 的主配置文件不含社区身份，请在原设备「备份/恢复 → 导入/导出所有其他数据」保存 `OtherData` 文件。1.0.7 起也可以从保有原身份的设备重新导出主配置。先备份目标设备，再在对应栏目导入。
- **[隐私说明][privacy]**　查询使用 BV 号和分 P 标识。搬运匹配还可能发送来源视频编号和时长。投票或投稿会用到社区身份。可在设置关闭跳过统计上报。

### 只迁移社区身份或跳过记录

从 1.0.8 起，打开「设置 → 备份/恢复 → 跨设备迁移」。如果版本较旧，请按上面的步骤操作。

1. 在原设备选择「导出社区身份」。在目标设备先备份自己的身份，再点「检查备份文件」。也可以直接检查旧版的 `OtherData` 或 `Config` 文件。检查只在本机进行。
2. 确认两端使用同一社区服务器，核对文件与原设备的身份核对码，再点「仅恢复社区身份」。刷新后，提交数、帮助他人跳过次数和节省时间来自同一份服务器记录。不同身份的贡献不会合并。
3. 「您已跳过」来自扩展保存在浏览器中的统计。需要时从主配置选择「仅恢复跳过记录」，确认新旧数值后覆盖，不会累加。专用身份文件不含这项记录。

如果只剩不含社区身份的备份，昵称、核对码和旧版用户 ID 都无法找回原贡献。请勿把备份文件或其中的内容发到 Issue。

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
[GPL-3.0](LICENSE) · [服务端协议](worker/LICENSE) · [数据许可](https://bsbc.pages.dev/l) · [维护清单](ROADMAP.md) · [兼容性](COMPATIBILITY.md)

[ch]: https://bsbc.pages.dev/ch
[edge]: https://microsoftedge.microsoft.com/addons/detail/pchlimppjijogdbbpchdecmjkkhedlpb
[fx]: https://bsbc.pages.dev/fx
[release]: https://github.com/yingluom/BilibiliSponsorBlock/releases/latest
[previous]: https://github.com/yingluom/BilibiliSponsorBlock/releases/tag/community-1.0.7.3
[chrome]: https://yingluom.github.io/d/
[demo]: https://bsbc.pages.dev/v
[speedtest]: https://yingluom.github.io/n/
[archive]: https://github.com/yingluom/BilibiliSponsorBlock/releases/tag/data-2026-12-12
[mirror]: docs/local-mirror.md
[privacy]: https://yingluom.github.io/p/
[report]: https://bsbc.pages.dev/f
[issues]: https://github.com/yingluom/BilibiliSponsorBlock/issues
