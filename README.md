# 空降助手 · 社区版

看 B 站时，自动跳过社区标记的赞助片段。没有标注的视频照常播放；你也可以提交片段、投票或纠正分类。

**[下载 Chrome 扩展][chrome]** · [版本记录与源码][release] · [项目网站][site] · [贡献排行][rank]

> 本仓库是 [hanydd/BilibiliSponsorBlock][upstream] 的非官方维护分支，与原团队无隶属关系。

## 安装与更新

1. 下载 **`Chrome-community-stats.zip`**，解压到一个固定文件夹。不要下载 GitHub 自动生成的 `Source code`。
2. 打开 `chrome://extensions`，开启右上角的「开发者模式」。
3. 点击「加载已解压的扩展程序」，选择直接包含 `manifest.json` 的文件夹。若旧版仍在 Chrome 中，只留一个版本启用。

不用填写服务器。打开[试播视频](https://www.bilibili.com/video/BV1eBCKYWEc9/?t=38)，从 38 秒开始播放，默认设置下应在约 40 秒处自动跳到约 52 秒。

**已安装？** 下载新版并解压覆盖原文件夹，再到扩展管理页点「重新加载」。社区版目前不通过 Chrome 网上应用店分发。

## 使用

- **跳过与标注：** 在视频页跳过赞助片段、提交起止时间，或对已有标注投票、纠错。
- **我的贡献：** 从弹窗查看提交记录和贡献日历，也可以打开独立排行榜。
- **搬运绑定：** 在视频简介区提交 YouTube 原片链接。简介有唯一匹配的原片链接、分 P 和时长也匹配时，才应用对应片段。

## 问题反馈

在 [Issues](https://github.com/yingluom/BilibiliSponsorBlock/issues) 附上扩展版本、BV 号及分 P、复现步骤和实际结果。请勿附上 Cookie、令牌或个人资料。服务异常可先看[状态接口][status]。

## 源码与数据

客户端源码在仓库根目录，社区后端在 [`worker/`](worker/)，项目网站在 [`site/`](site/)。Release 附带对应源码 `Source-community-stats.zip` 与 `SHA256SUMS.txt`。客户端沿用 [GPL-3.0](LICENSE)，后端许可见 [worker/LICENSE](worker/LICENSE)。

历史标注分批恢复，不迁移旧账号、旧用户名或个人贡献榜。仓库不附带历史原始库。参见[历史标注许可][license]和 [YouTube 搬运片段数据来源](https://sponsor.ajay.app/database)。

[原团队停运公告](https://github.com/hanydd/BilibiliSponsorBlock/blob/24ece0749f4684726935ae8d26684736c8176a11/README.md) · [上游项目][upstream]

[chrome]: https://github.com/yingluom/BilibiliSponsorBlock/releases/download/community-0.18.0-r2/Chrome-community-stats.zip
[release]: https://github.com/yingluom/BilibiliSponsorBlock/releases/tag/community-0.18.0-r2
[upstream]: https://github.com/hanydd/BilibiliSponsorBlock
[site]: https://bili-community-segments-pilot-20261205.young-heart-7bbd.workers.dev/
[rank]: https://bili-community-segments-pilot-20261205.young-heart-7bbd.workers.dev/stats
[status]: https://bili-community-segments-pilot-20261205.young-heart-7bbd.workers.dev/community/api/ready
[license]: https://bili-community-segments-pilot-20261205.young-heart-7bbd.workers.dev/license
