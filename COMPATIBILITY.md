# 兼容性与功能范围

| 功能 | 空降助手 · 社区版 |
| --- | --- |
| 自动与手动跳过、静音、撤销和时间轴标记 | 正常使用。桌面 Chromium 的两套规则和桌面 Firefox 均有真实视频验收。 |
| 片段提交、投票、分类纠错 | 有隔离社区服务的浏览器回归。新贡献使用社区自己的身份。 |
| 我的贡献、贡献日历和社区排行 | 可以查看新社区的记录。 |
| 搬运关联 | 支持简介中有唯一 YouTube 来源且分 P、时长匹配的绑定与片段查询。部分旧版搬运投票和手动刷新流程仍待补齐。 |
| 无标注、故障和限流 | 分别显示状态。短时故障可沿用同一分 P 的近期本机标注。 |
| 节点测速与本机/NAS 镜像 | 设置页内置节点测速与一键设为首选；官网 `/n/` 提供纯前端延迟对比与 JSON 导出；`scripts/local_mirror.py` 支持本机及 `--host 0.0.0.0` 局域网只读镜像。 |
| 版本更新 | Chrome 可在播放器弹窗看到更新提示，也可从设置手动检查。Firefox 商店版本的更新由 Firefox 处理。 |
| 视频列表标签、锁定分类、分 P 替换和社区远程规则配置 | 对应服务接口还在维护清单，当前可用范围以实际客户端和服务为准。 |
| Chrome 桌面版 | [Chrome 应用商店](https://chromewebstore.google.com/detail/jknlpoolafhfiiokeflifkdkdpngmbbe) 已上架。GitHub 同步提供可直接解压安装的稳定版 ZIP（当前 `1.0.7`）。 |
| Firefox 桌面版 | GitHub 提供未签名测试 ZIP，需临时加载。商店版本以 Mozilla 后台状态为准。 |
| Edge、Firefox Android 和 Safari | 渠道和对应设备还需验证。 |

## 历史附件怎么选

日常安装 Chrome 请用[Chrome 应用商店](https://chromewebstore.google.com/detail/jknlpoolafhfiiokeflifkdkdpngmbbe)。1.0.0 至 1.0.2 的发布页分别提供 Chrome 安装包、Firefox 未签名测试包、对应源码和 SHA256SUMS.txt。核对下载时请使用同一个发布页的校验文件。

0.18.0-r2 额外附带自动构建的 Edge、Firefox、Safari 和 ChromeExtension.zip。该版本留存的 Chrome 升级验收使用 Chrome-community-stats.zip。Edge 和 Safari 的这些历史附件尚无正式版浏览器验收记录。0.18.0 的附件只有 Chrome 社区包、源码与校验文件。

data-2026-11-22 提供匿名跳过标注和校验文件，供离线使用。

[最新发布](https://github.com/yingluom/BilibiliSponsorBlock/releases/latest) · [维护清单](ROADMAP.md)
