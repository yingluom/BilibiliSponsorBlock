# BilibiliSponsorBlock · 空降助手社区版
个人独立维护的非官方分支，与原团队无隶属关系。免费使用；浏览器客户端沿用 GPL-3.0，保留原项目许可证及版权声明。

## 在 Chrome 安装
1. 到 [Releases](https://github.com/yingluom/BilibiliSponsorBlock/releases) 下载 **Chrome-community-stats.zip**（不要下载 GitHub 自动生成的 Source code）。
2. 解压到固定文件夹，确认里面直接有 manifest.json。
3. 打开 chrome://extensions，开启「开发者模式」，点击「加载已解压的扩展程序」，选择上述文件夹。不要同时启用旧版。
4. 打开[测试视频](https://www.bilibili.com/video/BV1eBCKYWEc9/?t=38)，播放至约 40 秒。使用默认设置时应自动跳过已有赞助标注，无需填写服务器。
5. 更新时用新包替换该文件夹内的文件，再到扩展管理页点击重新加载。

不是 Chrome 商店一键安装包。已在干净 Chromium 配置中验证公开安装包和真实视频播放；正式版 Chrome 手动安装全流程尚未验收。

## 项目与数据
[社区项目页](https://bili-community-segments-pilot-20261205.young-heart-7bbd.workers.dev/) · [原项目](https://github.com/hanydd/BilibiliSponsorBlock)。
没有标注的视频正常播放。服务受免费额度限制。历史标注分批恢复，不迁移旧用户资料。此仓库不分发历史数据库、个人身份或部署凭据。
社区后端源码在 worker/，静态页面在 site/。Releases 中的 Source-community-stats.zip 是发布包对应源码；SHA256SUMS.txt 用于校验。搬运片段使用 [SponsorBlock 社区数据](https://sponsor.ajay.app/database)，遵循 CC BY-NC-SA 4.0。

## 原团队公告（保留原文）
# 项目停止维护公告

各位朋友，到了说再见的时候了。因为收到相关合规通知，经慎重考虑，本项目今日正式停止维护并下架。

从 2024 年 1 月我们的fork敲下第一行代码，到 2024 年 4 月 11 日上架 Chrome 商店，再到今天 2026 年 12 月 4 日，整整 967 天。一路走来，有被大家推荐后用户猛涨的惊喜，也有中途的种种波折。前阵子刚在 0.18.0 版本里上线了“个人贡献日历”，原本还规划了不少有意思的新特性，可能很多人还没来得及发现，就要先告别了。唯一有些遗憾的，是我平时总习惯闷头写代码、在社区里不太活跃，和大家交流得不算多，错过了不少好点子。

目前配套服务端已经彻底停止，本仓库也正在清理中，各大浏览器扩展商店也在同步下架中。感谢大家的理解，也请不要对本项目进行二次分发或传播。

衷心感谢这 967 天里每一位用过，点过 Star，提过 Issue 和 PR，或者顺手点过一次提交的朋友。江湖路远，咱们下个开源项目再见！

