# 空降助手 · 维护清单

[安装与使用](README.md) · [兼容性](COMPATIBILITY.md) · [社区查询 API](docs/community-api.md) · [服务状态](https://yingluom.github.io/u/)

## 版本范围

1.0.8 包含以下相对 [1.0.7.3](https://github.com/yingluom/BilibiliSponsorBlock/releases/tag/community-1.0.7.3) 的改进。可下载的版本见 [GitHub Releases](https://github.com/yingluom/BilibiliSponsorBlock/releases)。商店独立审核，安装版本以浏览器显示为准。官网与服务端可独立更新。

| 1.0.8 的变化 | 回归重点 |
| --- | --- |
| [跨设备迁移与旧备份检查](https://github.com/yingluom/BilibiliSponsorBlock/issues/5) | 识别缺失社区身份的旧配置。单独恢复身份时保留目标设备设置，恢复个人跳过统计时明确提示覆盖。 |
| [合集切换](https://github.com/yingluom/BilibiliSponsorBlock/issues/12) | 连续切换视频或分 P 后，弹窗、进度条和实际跳过区间对应当前视频。 |
| [Firefox 贡献授权](https://github.com/yingluom/BilibiliSponsorBlock/issues/13) | 弹窗和设置页可重新请求授权。公开昵称被拒绝时允许重试。 |
| [内置指南](https://github.com/yingluom/BilibiliSponsorBlock/issues/14) | 提交菜单和分类入口离线可用，打开指南后保留草稿。 |
| 搬运视频来源与刷新 | 从简介提取唯一的 YouTube 来源，用户确认提交后才公开关联。社区接口隐藏旧版关联投票，兼容旧接口时保留。 |
| 设置搜索、离线包导入与更新检查 | 支持键盘搜索和跳转。导入失败标出首个问题行并保留原数据。按原安装包选择 Chrome 或 Edge ZIP。 |

## 离线数据与隐私

**正式版 1.0.8** 支持手动下载[匿名快照](https://github.com/yingluom/BilibiliSponsorBlock/releases/tag/data-2026-12-12)，核对发行页的 SHA-256 后再从本机导入。快照只收录指定日期的公开跳过标注。在线服务明确返回空列表时，优先使用线上结果。

**开发分支，1.0.8 未包含以下改动**

- 在设置中主动获取快照，按扩展内置清单在本机核对文件和记录数。下载不带视频标识、社区身份或 Cookie，下载站仍可见 IP 地址。保留手动导入和取消下载入口。
- 旧协议仅允许指定的公开查询切换镜像。投稿、投票、昵称和个人统计固定走用户选定的主站。按服务配置隔离标注与封面缓存，无痕查询绕过普通缓存。
- [独立静态分发](docs/local-mirror.md#独立分发静态快照)只使用已核验的公开发行包并保留署名和许可。下载站与在线查询节点分开维护。

## 下一次发布

- [ ] 核验两个 HTTPS 下载源与原发行包一致。测试损坏、超时、取消及另一设置页同时更新时是否保留原数据。核对镜像切换后个人请求的目标。
- [ ] 在 Firefox 或 Floorp 中核对授权提示、拒绝后重试及贡献查询。保留隔离浏览器中的权限模拟回归。
- [ ] 从同一提交构建安装包、源码和校验文件。按[发布流程](docs/release-process.md)验收 ZIP 覆盖、数据保留和商店更新。新版本可用后跟进 [#5](https://github.com/yingluom/BilibiliSponsorBlock/issues/5) 的迁移反馈。
- [x] [Microsoft Edge 加载项](https://microsoftedge.microsoft.com/addons/detail/pchlimppjijogdbbpchdecmjkkhedlpb) 已有公开页面。官网、使用指南和 Edge 商店版设置页提供直达入口。ZIP 版继续按实际安装包检查更新。
- [ ] 逐项核对视频标签、锁定分类、分 P 替换、远程配置，补充[兼容性说明](COMPATIBILITY.md)和回归用例。

## 后续规划

- [ ] 设计快照更新检查，默认不自动替换。显示发布日期、记录数和来源，验证新版后由用户决定是否更新。
- [ ] 明确[实时查询节点](docs/local-mirror.md#实时节点规划)的自愿准入和退出流程，检查 HTTPS、数据时效、接口兼容性与日志保留范围。支持用户选择和移除节点。

## 持续维护

- [x] 独立维护社区版，保留上游历史、署名与许可证。官网和使用说明支持简体中文、繁體中文、English 和日本語。
- [x] 验收自动跳过、重叠提示合并、提交、投票、分类纠错、贡献日历与排行。搬运绑定已验证去重及自动跳过。社区接口支持对 `page_ports` 关联手动刷新片段。
- [x] 社区构建保留仓库的服务器配置。CI 分开运行原接口模拟测试与社区 D1 隔离测试。[历史附件说明](COMPATIBILITY.md#历史附件怎么选)区分测试工件与正式安装包。
- [x] 两份历史清单共同确认的 389,815 条已核对入库。2026-12-12 历史表共 389,824 条。[同期公开快照](https://github.com/yingluom/BilibiliSponsorBlock/releases/tag/data-2026-12-12)包含社区新增片段，共 389,978 条可见、去重的跳过标注。官网实时总数还包括静音等其他动作。
- [x] 服务端每半小时检查就绪状态、示例分 P 和统计汇总。状态页分别展示最近 48 个时段与本机请求结果。
- [x] 区分无标注、限流与服务故障。异常时可使用同一分 P 的近期缓存或离线包，线上明确返回空列表时以线上结果为准。
- [x] 公开排行榜按排序缓存。提交、改名、投票、搬运绑定及跳过上报后清理当前节点的缓存。筛选和后续分页直接读取。
