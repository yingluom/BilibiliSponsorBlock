# 离线标注包与只读镜像

| 需求 | 选择 | 数据如何更新 |
| --- | --- | --- |
| 限流或断网时继续跳过已有片段 | 直接导入扩展 | 手动替换本机快照 |
| 让局域网里的设备查询同一份标注 | 启动 Python 只读服务 | 用新 ZIP 重启服务 |
| 给他人提供下载 | 用 HTTPS 分发已核验的匿名 ZIP | 按发行日期发布新文件 |
| 查询最新标注、提交、投票或查看个人贡献 | 使用[在线社区服务](community-api.md) | 由社区服务维护 |

快照只包含指定日期的公开跳过标注，不会同步后续投稿或撤回。播放视频仍需正常连接 B 站。

## 在扩展里直接使用

**正式版 1.0.8**　从[匿名标注发行页](https://github.com/yingluom/BilibiliSponsorBlock/releases/tag/data-2026-12-12)手动下载 ZIP 和 `SHA256SUMS.txt`。在下载目录运行以下 PowerShell 命令，将结果与发行页提供的校验值比对。文件名可以不同，校验值必须一致。

```powershell
Get-FileHash -Algorithm SHA256 -LiteralPath .\public-skip-segments-2026-12-12.zip
```

在设置里搜索「离线」，已有自定义数据时先「导出 CSV 备份」，再选「导入 ZIP / CSV」。文件在本机解析。手动导入支持自定义文件，导入成功本身不能证明文件来自公开发行页。在线服务明确返回空列表时，以线上结果为准。

**开发分支，1.0.8 未包含**　点「获取并校验」才会请求快照，下载期间可以取消。扩展先访问 `yingluom.github.io`，失败或文件不符时尝试 `bsbc.pages.dev`。每个来源最多等待 30 秒。扩展按安装包内的[快照清单](../src/config/snapshotRelease.json)在本机核对字节数、SHA-256 和去重后的标注数。已有数据时会询问是否替换，校验失败或取消时保留原数据。

扩展不在后台检查或更新快照。下载请求只使用固定日期路径，不带 Cookie、网页来源、当前视频标识或社区身份。托管方仍能看到 IP 地址、请求时间和文件路径。手动访问网站时适用该站点的隐私规则。

## 启动服务

本机服务默认只监听 `127.0.0.1`，无需注册或公网地址。扩展按 BV 号和分 P 的 CID 查询，时间轴和跳过规则仍由扩展处理。

1. 下载本仓库源码以及[匿名标注发行包](https://github.com/yingluom/BilibiliSponsorBlock/releases/tag/data-2026-12-12)中的 `public-skip-segments-2026-12-12.zip`，保留 ZIP 原样。
2. 在包含 `scripts`、`worker` 的仓库根目录打开终端，用 Python 3 启动服务。将最后一个参数换成 ZIP 的实际路径。

   ```sh
   python scripts/local_mirror.py "public-skip-segments-2026-12-12.zip"
   ```

3. 终端显示 `389978 segments ready` 后，将 **`http://127.0.0.1:8765/readonly`** 填入扩展的「设置 → 其他 → 服务器节点」首选服务器，保存并允许访问本机地址。关闭测试服务器开关，刷新视频页。
4. 可在浏览器打开 [就绪状态](http://127.0.0.1:8765/readonly/api/ready) 或[节点统计](http://127.0.0.1:8765/readonly/api/stats)。[示例分 P](http://127.0.0.1:8765/readonly/api/segments?bv=BV1111wBbE2a&cid=33644743260) 包含从 127.066 秒到 163.881 秒的赞助区间。也可以直接在[在线节点测速页](https://bsbc.pages.dev/n/)检测本机节点延迟。如果端口被占用，启动时加 `--port 8766`，并将扩展地址改为相同端口。

停止服务时按 **Ctrl+C**。要恢复联网贡献，使用首选服务器旁的「重置」，然后刷新视频页。

## 局域网 / NAS 与第三方客户端

- 如需在同一局域网或 NAS 上为多台设备提供只读查询，可传入 `--host 0.0.0.0`（例如 `python scripts/local_mirror.py "public-skip-segments-2026-12-12.zip" --host 0.0.0.0 --port 8765`），客户端填写 `http://<NAS局域网IP>:8765/readonly`。仅建议在可信内网使用。浏览器还需允许访问该地址。Firefox 版的自定义节点仅开放 HTTPS，需为镜像配置 HTTPS，或直接在扩展中导入 ZIP。
- 服务同时兼容 `/readonly/api/...` 与根路径 `/api/...`（含 `/api/ready`、`/api/stats`、`/api/segments?bv=...&cid=...` 以及按 4 位 SHA-256 前缀查询的 `/api/skipSegments/<prefix>`），方便各类客户端接入。

## 数据与支持范围

- 启动时验证 ZIP 的 SHA-256，再用仓库内的数据库结构建立内存索引。支持 2026-12-12（389,978 条）与 2026-11-22（389,835 条）两份匿名发行包，按文件内容识别版本。服务只读取 BV、CID、起止时间与分类。关闭进程即释放索引，重启时重新读取 ZIP。
- 快照有的分 P 会返回对应片段，未收录的分 P 返回空列表。本机服务支持读取、就绪检查、汇总计数、前缀查询和许可查询；提交、投票、搬运绑定及社区统计需使用社区服务器。
- 数据由 BilibiliSponsorBlock / 小电视空降助手及其社区贡献者提供，按 [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/) 分发。发行包附来源说明和校验文件。本机服务的 `/readonly/license` 也可查看署名及来源。

## 独立分发静态快照

以下命令使用开发分支的[静态站点构建脚本](../site/build-pages.mjs)。在仓库根目录执行，输出目录请用新目录。脚本不会清理已有文件。

```sh
node site/build-pages.mjs ./snapshot-site --snapshot ./public-skip-segments-2026-12-12.zip
```

1. **检查输入。** 当前清单指定 6,813,007 字节、389,978 条标注。[打包代码](../site/offline.mjs)核对 ZIP 大小和 SHA-256，任一不符即停止。省略 `--snapshot` 时生成的下载页指向原发行页，不复制 ZIP。
2. **只发布公开文件。** 独立下载站只需按原路径提供 `/data/2026-12-12.zip` 和 `/data/manifest.json`。清单列出日期、来源、署名及许可。保留 ZIP 内的 `SOURCE.txt`、`LICENSE.txt` 和五列匿名 CSV 原样，在下载入口注明来源和许可。不要上传原始数据库、用户资料、个人备份、日志或密钥。
3. **核对线上副本。** 使用 HTTPS 直达文件，确保返回 HTTP 200。重新下载并对照原发行页的 SHA-256，不能仅依赖镜像自己的清单。若需跨站读取，可参考输出目录里的 `_headers`，只为公开文件开放读取。
4. **按日期更新。** 新快照先核对公开来源、许可、字段和记录数，再发布新日期路径。保留已发布文件的原始内容，避免旧扩展校验失败。更新扩展预期版本或内置下载源需单独审查清单并随扩展发布。

项目维护者部署官网和备用站后可运行 `node scripts/check-published-packs.mjs`。该命令从两个内置来源重新下载清单和 ZIP，逐站核对跨域读取、大小和 SHA-256，任一站失败时返回非零退出码。目标地址与预期校验值均取自本地版本清单。

完整站点还会生成 `/data/` 下载页，可在浏览器本机核对所选 ZIP，不会上传文件。独立下载站请注明维护方，提供原发行页链接，便于使用者独立核验。

静态站点不提供 `/api/segments`，请勿把下载站填作查询节点。独立站点不会自动加入扩展内置来源。要停止分发，可撤下链接和文件，已下载的副本仍由使用者管理。

## 实时节点规划

目前没有自动登记或同步机制。未来收录公开查询节点前，计划先核对运营方自愿申请、HTTPS、只读接口、样本响应、更新方式和日志保留说明。用户应能单独选择和移除节点。节点运营方可申请退出，持续失效或数据过期时暂停推荐。

查询节点可能看到 BV 号和 CID，旧协议按前缀查询。开发分支将旧协议的投稿、投票、昵称和个人统计固定到用户选择的主站，主站失败也不会把这些请求转发给自动选中的镜像。使用 1.0.8 的旧协议用户请只配置自己信任的服务。

## Local setup / 本機使用 / ローカルでの利用

**English.** Download the anonymous snapshot ZIP linked above. From the project root, run the Python command in step 2 (add `--host 0.0.0.0` for LAN/NAS sharing). Set your extension’s primary server to `http://127.0.0.1:8765/readonly` (or your LAN IP), save, and refresh the video tab. Supports `/api/ready`, `/api/stats`, `/api/segments`, and `/api/skipSegments/<prefix>`. You can also test latency on the [speedtest page](https://bsbc.pages.dev/en/n/). To submit or vote, reset the primary server.

**繁體中文。** 從上方發行頁下載匿名標註 ZIP，在專案根目錄執行步驟 2 的 Python 指令（區域網路或 NAS 可加 `--host 0.0.0.0`）。將擴充功能的首選伺服器設為 `http://127.0.0.1:8765/readonly`，儲存後重新整理影片分頁，亦可於[節點測速頁](https://bsbc.pages.dev/zh-TW/n/)實測延遲。支援 `/api/ready`、`/api/stats`、`/api/segments` 與 `/api/skipSegments/<prefix>`；如需提交或投票，請重設首選伺服器。

**日本語。** 上記の配布ページから匿名データの ZIP を取得し、プロジェクトのルートで手順 2 のコマンドを実行します（LAN / NAS 共有時は `--host 0.0.0.0` を指定）。拡張機能の優先サーバーに `http://127.0.0.1:8765/readonly` を設定し、保存後に動画タブを更新してください。[ノード速度測定](https://bsbc.pages.dev/ja/n/)からも応答時間を確認できます。`/api/ready`、`/api/stats`、`/api/segments`、`/api/skipSegments/<prefix>` に対応しています。投稿・投票する場合は優先サーバーをリセットしてください。
