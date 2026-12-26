# 参与空降助手 · 社区版

社区版在 [yingluom/BilibiliSponsorBlock](https://github.com/yingluom/BilibiliSponsorBlock) 独立维护。反馈问题、提交代码时请认准本仓库的 `community-maintained` 分支。

## 从哪里开始

- **遇到故障**　先检索[已有问题](https://github.com/yingluom/BilibiliSponsorBlock/issues)。[反馈问题](https://github.com/yingluom/BilibiliSponsorBlock/issues/new/choose)时附上浏览器、扩展版本、安装方式、复现步骤和实际结果。播放相关问题可补充 BV 号、分 P 和时间点。
- **改进文档或翻译**　可以从修正一个容易误解的选项、补一条复现步骤或核对对应语言的安装说明开始。改动界面文字时请注明语言和所在页面。
- **修复功能**　尽量补上能重现问题的测试。涉及跳过行为时，可先阅读[规则引擎设计与回归测试](docs/skip-rules-implementation.md)。

Issue 和 PR 公开可见。请勿上传社区身份、设置备份、Cookie、密钥或完整的浏览器日志。分享截图前请遮住个人信息。

## 本地运行

准备 Git、Node.js 20 或以上版本、Python 3 和要测试的浏览器。GitHub Actions 使用 Node.js 24。

```sh
git clone --branch community-maintained https://github.com/yingluom/BilibiliSponsorBlock.git
cd BilibiliSponsorBlock
npm ci
npm run build:dev
```

仓库已包含 `config.json`。缺失时才需要复制 `config.json.example`。若出现 `CompileConfig` 字段错误，请先对比两份文件，补齐缺失的字段，保留自己的设置。JSON 文件不支持注释。

| 目标 | 命令 | 加载方式 |
| --- | --- | --- |
| Chrome | `npm run build:dev` 或 `npm run build:chrome` | 在 `chrome://extensions` 开启开发者模式，加载 `dist/` |
| Edge | `npm run build:edge` | 在 `edge://extensions` 开启开发人员模式，加载 `dist/` |
| Firefox | `npm run build:dev:firefox` 或 `npm run build:firefox` | 在 `about:debugging#/runtime/this-firefox` 临时加载 `dist/manifest.json` |
| Safari | `npm run build:safari` | 在装有 Xcode 的 Mac 上用 `npm run build:safari:macos` 生成 `safari/` 工程 |

不同构建共用 `dist/`。切换目标浏览器后，请重新加载对应扩展并刷新视频页。开发时也可用 `npm run dev` 或 `npm run dev:firefox` 通过 [web-ext](https://extensionworkshop.com/documentation/develop/web-ext-command-reference/#commands) 启动浏览器并监听代码变化。

## 验证和提交

1. `npm test` 会构建 Chrome 扩展并运行单元测试。页面交互相关改动可按 [Playwright 测试指南](docs/playwright-e2e.md) 运行离线回归。
2. 提交代码时，先在 GitHub 上 Fork [社区仓库](https://github.com/yingluom/BilibiliSponsorBlock/fork)。如果按上面的命令克隆了社区仓库，请将自己的 Fork 添加为另一个远程仓库，并把工作分支推送到自己的 Fork。
3. PR 的目标请选择 `yingluom/BilibiliSponsorBlock` 的 `community-maintained` 分支。说明改动解决的问题、验证方式和仍未覆盖的场景。界面改动可附上前后截图。

维护者可查阅[版本发布流程](docs/release-process.md)和[商店提交与审核](docs/store-publishing.md)。

## 署名和许可

本项目沿用 [hanydd/BilibiliSponsorBlock](https://github.com/hanydd/BilibiliSponsorBlock) 的开发历史，源自 [SponsorBlock](https://github.com/ajayyy/SponsorBlock) v5.4。自 SponsorBlock v5.5.9 起，相关改动按需手动移植。

向扩展贡献代码即表示同意按照 [GPL-3.0](LICENSE) 发布相关贡献。服务端代码请参阅[服务端许可](worker/LICENSE)。
