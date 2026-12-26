# 兼容性与功能范围

| 功能 | 空降助手 · 社区版 |
| --- | --- |
| 自动与手动跳过、静音、撤销和时间轴标记 | 正常使用。桌面 Chromium 的两套规则和桌面 Firefox 均有真实视频验收。 |
| 片段提交、投票、分类纠错 | 有隔离社区服务的浏览器回归。新贡献使用社区自己的身份。 |
| 我的贡献、贡献日历和社区排行 | 可以查看新社区的记录。 |
| 搬运关联与手动刷新 | 社区服务支持简介中有唯一 YouTube 来源、分 P 和时长匹配的关联（`page_ports`）。可查询和手动刷新该关联的片段。开发分支新增「从简介填入」，确认提交后才会公开关联。 |
| 搬运关联投票 | 社区接口不支持旧版的关联投票，开发分支在社区服务下隐藏该按钮。连接兼容的旧接口时仍可投票。对片段本身的投票不受影响。 |
| 无标注、故障和限流 | 分别显示状态。短时故障可沿用同一分 P 的近期本机标注或手动导入的离线包。线上明确返回空时以线上为准。 |
| 节点测速与本机/NAS 镜像 | 设置页内置节点测速与一键设为首选；官网 `/n/` 提供纯前端延迟对比与 JSON 导出；`scripts/local_mirror.py` 支持本机及 `--host 0.0.0.0` 局域网只读镜像。 |
| 版本更新 | Chrome、Firefox、Edge 商店版均由对应浏览器自动更新；手动安装的 Chrome / Edge ZIP 可在设置页检查 GitHub 新版。 |
| 视频列表标签、锁定分类、分 P 替换和社区远程规则配置 | 对应服务接口还在维护清单，当前可用范围以实际客户端和服务为准。 |
| Chrome 桌面版 | [Chrome 应用商店](https://bsbc.pages.dev/ch) 已上架。GitHub 同步提供可直接解压安装的稳定版 ZIP。 |
| Firefox（桌面 140+ / Android 142+） | [Firefox 附加组件商店 (AMO)](https://bsbc.pages.dev/fx) 已过审公开上架，支持桌面与 Android 一键安装及自动更新。GitHub 同步提供测试包 ZIP。 |
| Microsoft Edge 桌面版 | 从 [Microsoft Edge 加载项](https://microsoftedge.microsoft.com/addons/detail/pchlimppjijogdbbpchdecmjkkhedlpb) 安装，由 Edge 自动更新。也可以[下载 Edge ZIP](https://yingluom.github.io/ez/)，解压后在 `edge://extensions` 加载。手动版需自行覆盖更新。 |
| 第三方移动端客户端 | [yzhao-iop/PiliPlus](https://github.com/yzhao-iop/PiliPlus)（社区贡献者独立维护的 Flutter 客户端分支，已适配社区版查询、投票与提交接口，非本仓库官方构建）。 |
| Safari | 历史版本曾附带未验收构建包，当前暂未正式上架。 |

## 历史附件怎么选

日常安装 Chrome 请用[Chrome 应用商店](https://bsbc.pages.dev/ch)。1.0.0 至 1.0.2 的发布页分别提供 Chrome 安装包、Firefox 未签名测试包、对应源码和 SHA256SUMS.txt。核对下载时请使用同一个发布页的校验文件。

0.18.0-r2 额外附带自动构建的 Edge、Firefox、Safari 和 ChromeExtension.zip。该版本留存的 Chrome 升级验收使用 Chrome-community-stats.zip。Edge 和 Safari 的这些历史附件尚无正式版浏览器验收记录。0.18.0 的附件只有 Chrome 社区包、源码与校验文件。

data-2026-12-12（及早期 data-2026-11-22）提供匿名跳过标注和校验文件，供离线数据包与本机镜像使用。

[最新发布](https://bsbc.pages.dev/r) · [维护清单](ROADMAP.md)
