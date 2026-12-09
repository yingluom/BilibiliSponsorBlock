<p align="center">
  <img src="public/icons/IconSponsorBlocker256px.png" width="108" height="108" alt="空降助手 · 社区版" />
</p>

<h1 align="center">空降助手 · 社区版</h1>

<p align="center">
  看 B 站视频时，自动跳过观众共同标注的赞助广告、片头片尾、三连提醒和无关闲聊。支持倍速快进、静音与一键撤销。
</p>

<p align="center">
  <a href="https://chromewebstore.google.com/detail/jknlpoolafhfiiokeflifkdkdpngmbbe"><img src="https://img.shields.io/badge/Chrome%20商店-一键安装-215e50?style=flat-square&logo=googlechrome&logoColor=white" alt="Chrome 应用商店" /></a>
  <a href="https://github.com/yingluom/BilibiliSponsorBlock/releases/latest"><img src="https://img.shields.io/github/v/release/yingluom/BilibiliSponsorBlock?style=flat-square&label=最新版本&color=316c60" alt="最新版本" /></a>
  <a href="https://github.com/yingluom/BilibiliSponsorBlock/actions/workflows/ci.yml"><img src="https://img.shields.io/github/actions/workflow/status/yingluom/BilibiliSponsorBlock/ci.yml?branch=community-maintained&style=flat-square&label=CI" alt="CI 状态" /></a>
  <a href="LICENSE"><img src="https://img.shields.io/github/license/yingluom/BilibiliSponsorBlock?style=flat-square&label=协议" alt="GPL-3.0" /></a>
  <a href="https://t.me/bilibiliadskip"><img src="https://img.shields.io/badge/Telegram-@bilibiliadskip-2CA5E0?style=flat-square&logo=telegram&logoColor=white" alt="Telegram 频道" /></a>
</p>

<p align="center">
  <b>简体中文</b> · <a href="README.zh-TW.md">繁體中文</a> · <a href="README.en.md">English</a> · <a href="README.ja.md">日本語</a>
</p>

<p align="center">
  <a href="https://yingluom.github.io/">项目官网</a> ·
  <a href="https://yingluom.github.io/v">试播示例视频</a> ·
  <a href="https://yingluom.github.io/c/">社区数据看板</a> ·
  <a href="https://yingluom.github.io/s">贡献排行榜</a> ·
  <a href="https://yingluom.github.io/n/">在线节点测速</a> ·
  <a href="https://yingluom.github.io/u/">服务状态</a> ·
  <a href="https://yingluom.github.io/f">反馈问题</a>
</p>

---

## 1. 这款扩展能做什么

- **精准跳过各类片段**：支持赞助/恰饭、无偿自我推广、三连互动提醒、片头/片尾、精彩时刻、填充黑屏与无关闲聊等分类，并在播放器进度条用不同颜色标出位置。
- **不想硬切？改用倍速或手动**：在设置里把自动跳过替换为倍速快进（如 `2×`、`3×`），或改为只在角落弹出「跳过」按钮，完全由你决定。
- **按 UP 主放行**：在播放器弹窗里点一下，即可把当前频道加入白名单，支持某个创作者的全部内容。
- **人人可参与标注与纠错**：在播放器直接记录起止时间并预览后提交；跳过提示中支持点赞、差评或更正分类，还能把搬运视频与 YouTube 原片片段绑定。
- **独立社区节点与离线容错**：内置在线节点测速、多节点故障自动切换，以及本机 1 小时分 P 缓存回退；也支持在本地电脑或 NAS 上运行只读镜像。

---

## 2. 安装与更新

| 渠道 | 首次安装 | 日后更新 |
| --- | --- | --- |
| **[Chrome 应用商店][store]**（推荐） | 点击「添加至 Chrome」确认安装，随后刷新已打开的 B 站标签页。 | 商店发布新版后由 Chrome 自动更新，无需手动操作。 |
| **[Chrome 离线 ZIP][chrome]** | 将 `Chrome-community-stats.zip` 解压到一个**不会移动的固定目录**；打开 `chrome://extensions`，开启右上角「开发者模式」，点击「加载已解压的扩展程序」，选中直接包含 `manifest.json` 的文件夹。 | 弹窗和「设置 → 行为/左侧工具」会提示新版。下载新 ZIP **覆盖解压到原目录**，再到 `chrome://extensions` 点击原扩展卡片的「重新加载」并刷新视频页。 |
| **[Firefox 桌面测试包][release]** | 下载 `Firefox-BilibiliSponsorBlock-Community-*.zip`，在桌面版 Firefox 140+ 打开 `about:debugging#/runtime/this-firefox`，点击「临时载入附加组件」并选择该 ZIP。 | 临时加载的扩展在重启 Firefox 后会卸载，需重新载入；商店版审核进度以 AMO 后台为准。 |

> **小提示**：
> - 为保留你的设置、白名单和个人贡献统计，手动更新 ZIP 时**请务必覆盖原目录**并刷新原扩展，不要删掉扩展重新安装。
> - 如果同时装了商店版和 ZIP 版，请只启用其中**一个**，避免两个版本同时读取页面引起冲突。
> - Edge、Safari 等其他平台的当前支持情况见 [兼容性说明](COMPATIBILITY.md)。

---

## 3. 一分钟上手与界面预览

1. **立刻试播验证**：安装后打开[试播示例视频][demo]（从 `0:47` 开始播放）。默认规则下，播到约 `0:51` 时会自动跳过到约 `1:05`（同一赞助时段的重叠标注只显示一条提示）。
2. **观看操作演示**：[在线播放操作录屏（MP4，约 10.4 MiB）](https://yingluom.github.io/demo.mp4) · [下载仓库内原文件](docs/media/demo.mp4)

### 播放器弹窗

<img src="docs/media/popup.png" alt="播放器弹窗展示片段起止时间、频道白名单开关和设置入口" width="320">

点击扩展图标或播放器右侧入口即可打开弹窗：上半部分为当前频道白名单、总开关与设置按钮；中间展示当前视频的已收录片段（支持投票、隐藏、手动跳至结尾、复制编号）；下方显示你的社区代号、提交数和贡献日历入口。

### 设置跳过规则

[![设置页片段规则引擎，支持按类别设置跳过行为和进度条颜色](docs/media/settings.png)](docs/media/settings.png)

打开扩展「设置 → 行为 → 片段设置」，即可为每一类片段选择处理方式（自动跳过、手动跳过、仅显示标签、禁用等）以及进度条显示颜色。点开任意分类的「类别说明」可查看判断示例，所有修改即时自动保存。

### 常用功能速查

| 你想做什么 | 在哪里操作 |
| --- | --- |
| 开关自动跳过、倍速快进或最低片段时长 | 扩展「设置 → 行为」或播放器弹窗 |
| 撤销刚才的误跳、查看本视频所有片段 | 跳过提示条、播放器进度条或弹窗片段列表 |
| 提交新片段、投票或纠正分类 | 播放器控制栏标注按钮、跳过提示或弹窗 |
| 查看个人提交记录、收获统计与贡献热力图 | 弹窗「我的贡献」卡片或左侧「设置 → 我的贡献」 |
| 为搬运视频关联 YouTube 原片标注 | 视频简介区旁的搬运绑定按钮（校验唯一来源、分 P 与时长） |
| 切换界面语言（简中 / 繁中 / English / 日本語） | 设置页左侧栏「插件语言」 |

---

## 4. 节点测速与本机 / NAS 自建镜像

- **在线节点测速**：打开[节点测速页][speedtest]，直接从你的浏览器测量官方主站、本机镜像或自定义节点的 `/api/ready` 与真实查询延迟，支持一键复制最快节点地址或按延迟排序导出 JSON 清单。
- **扩展内置测速与一键切换**：打开扩展「设置 → 其他 → 服务器节点 → 本机线路测速」，测试后可直接点击「设为首选」。
- **本机 / 局域网 / NAS 只读镜像**：如果你希望完全在本地或内网查询历史标注，可下载[匿名标注快照][archive]，在仓库根目录运行：
  ```sh
  python scripts/local_mirror.py "public-skip-segments-2026-11-22.zip"
  ```
  局域网 / NAS 多设备共享可加上 `--host 0.0.0.0 --port 8765`，在扩展首选服务器填入 `http://<本机或NAS局域网IP>:8765/readonly`。详细接口与参数见 [本机镜像说明](docs/local-mirror.md)。

---

## 5. 社区数据、排行与频道

- **[社区数据看板][stats-site]**：查看全站累计收录片段、提交者、上报跳过次数、节省总时长、7/14 天趋势与各分类占比（未采集日期显示 `—`）。
- **[贡献排行榜][stats]**：支持按提交数、节省时间、收获赞、跳过次数、绑定搬运视频排序及按分类筛选。
- **[服务状态页][status]**：从当前网络实测 API 就绪状态、片段查询与汇总接口，并可查看定时监测历史。
- **[Telegram 频道](https://t.me/bilibiliadskip)**：接收版本更新与社区维护动态。

---

## 6. 常见问题排查

- **Q：覆盖 ZIP 后点击「重新加载」，版本号还是旧的？**
  打开 `chrome://extensions` 中该扩展的「详细信息」，核对底部显示的加载目录路径，确认新文件确实解压覆盖到了同一个文件夹（且直接包含 `manifest.json`，没有多嵌套一层同名文件夹）。
- **Q：换电脑或重装系统后，怎么保留我的社区代号和设置？**
  在「设置 → 备份/恢复」导出主设置文件（`BilibiliSponsorBlockConfig_*.json`，已自动包含你的社区身份与昵称）；如需连同未提交草稿一并迁移，可同时导出「其他数据」。新环境安装扩展后导入即可恢复「我的贡献」与排行榜归属。
- **Q：为什么试播视频能跳过，别的视频不跳？**
  先检查扩展总开关、对应分类是否为自动跳过、当前 UP 主是否在白名单。如果试播正常，通常说明当前视频或该分 P 还没有观众提交过标注；欢迎你顺手提交第一条。
- **Q：接口偶尔限流或断网时怎么办？**
  扩展默认启用 1 小时本机分 P 缓存回退，可在「设置 → 其他」查看缓存条数、清理缓存或关闭缓存。
- **Q：隐私与历史数据合规**
  播放查询仅发送 BV 号和分 P（搬运查询附公开来源编号与时长）；提交与投票使用本机随机生成的社区身份及其摘要；上报跳过统计仅发送片段编号、不含身份，且可在设置中关闭。历史匿名片段仅包含 `BV / CID / 起止秒数 / category`，遵循 CC BY-NC-SA 4.0 许可，不迁移任何旧账户资料。详见[隐私说明][privacy]。

反馈问题时请尽量附上**浏览器版本、扩展版本、BV 号与分 P、复现步骤**（请勿粘贴 Cookie 或令牌）：[提交 Issue][issues]。

---

## 7. 从源码构建与开源许可

需 **Node.js 20+**（以及 Python 3 用于运行本地镜像单测）：

```sh
npm ci
npm run build:chrome   # 构建结果输出在 dist/
npm test               # 构建并运行 Jest 单元测试
npm run lint           # ESLint 代码检查
```

各平台发布包（Chrome、Edge、Firefox）与源码归档及 `SHA256SUMS.txt` 见 [Releases][release]。客户端、服务端（[worker/](worker/)）与项目官网（[site/](site/)）源码均公开可查。

空降助手 · 社区版由独立社区维护，基于 [hanydd/BilibiliSponsorBlock](https://github.com/hanydd/BilibiliSponsorBlock) 与 [SponsorBlock](https://github.com/ajayyy/SponsorBlock) 的开源工作继续开发。

[客户端 GPL-3.0 协议](LICENSE) · [服务端协议](worker/LICENSE) · [数据来源与许可](https://yingluom.github.io/l) · [维护清单](ROADMAP.md) · [兼容性说明](COMPATIBILITY.md)

[store]: https://chromewebstore.google.com/detail/jknlpoolafhfiiokeflifkdkdpngmbbe
[release]: https://yingluom.github.io/r
[chrome]: https://yingluom.github.io/d
[demo]: https://yingluom.github.io/v
[stats]: https://yingluom.github.io/s
[stats-site]: https://yingluom.github.io/c/
[site]: https://yingluom.github.io/
[status]: https://yingluom.github.io/u/
[speedtest]: https://yingluom.github.io/n/
[issues]: https://yingluom.github.io/f
[archive]: https://yingluom.github.io/a/
[privacy]: https://yingluom.github.io/zh-CN/privacy/
