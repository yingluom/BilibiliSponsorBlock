<p align="center">
  <img src="public/icons/IconSponsorBlocker256px.png" width="108" height="108" alt="空降助手 コミュニティ版" />
</p>

<h1 align="center">空降助手 コミュニティ版</h1>

<p align="center">
  Bilibili の動画再生中に、視聴者が登録したスポンサー紹介・イントロ・エンディング・登録案内などを自動スキップ。早送り・ミュート・ワンクリック取り消しに対応。
</p>

<p align="center">
  <a href="https://chromewebstore.google.com/detail/jknlpoolafhfiiokeflifkdkdpngmbbe"><img src="https://img.shields.io/badge/Chrome%20ウェブストア-Chrome%20に追加-215e50?style=flat-square&logo=googlechrome&logoColor=white" alt="Chrome ウェブストア" /></a>
  <a href="https://github.com/yingluom/BilibiliSponsorBlock/releases/latest"><img src="https://img.shields.io/github/v/release/yingluom/BilibiliSponsorBlock?style=flat-square&label=最新版&color=316c60" alt="最新版" /></a>
  <a href="https://github.com/yingluom/BilibiliSponsorBlock/actions/workflows/ci.yml"><img src="https://img.shields.io/github/actions/workflow/status/yingluom/BilibiliSponsorBlock/ci.yml?branch=community-maintained&style=flat-square&label=CI" alt="CI" /></a>
  <a href="LICENSE"><img src="https://img.shields.io/github/license/yingluom/BilibiliSponsorBlock?style=flat-square&label=ライセンス" alt="GPL-3.0" /></a>
  <a href="https://t.me/bilibiliadskip"><img src="https://img.shields.io/badge/Telegram-@bilibiliadskip-2CA5E0?style=flat-square&logo=telegram&logoColor=white" alt="Telegram チャンネル" /></a>
</p>

<p align="center">
  <a href="README.md">简体中文</a> · <a href="README.zh-TW.md">繁體中文</a> · <a href="README.en.md">English</a> · <b>日本語</b>
</p>

<p align="center">
  <a href="https://yingluom.github.io/ja/">公式サイト</a> ·
  <a href="https://yingluom.github.io/v">動画で試す</a> ·
  <a href="https://yingluom.github.io/ja/c/">コミュニティ統計</a> ·
  <a href="https://yingluom.github.io/s">貢献ランキング</a> ·
  <a href="https://yingluom.github.io/ja/n/">ノード速度測定</a> ·
  <a href="https://yingluom.github.io/ja/u/">稼働状況</a> ·
  <a href="https://yingluom.github.io/f">不具合を報告</a>
</p>

---

## 1. 主な機能

- **分類ごとの細かな制御**：スポンサー、自己宣伝、高評価・登録の呼びかけ、イントロ／エンディング、見どころ、前後の余白、本題と無関係な部分ごとに動作とタイムラインの色を設定できます。
- **早送りや手動スキップにも対応**：即座のスキップだけでなく、倍速再生（`2×`、`3×` など）への置き換えや、手動スキップボタンのみ表示する設定も可能です。
- **チャンネル許可リスト**：お気に入りの投稿者をポップアップからワンクリックで対象外にできます。
- **投稿・投票・転載ひも付け**：プレーヤーから開始／終了時刻を記録・プレビューして投稿でき、通知から賛成／反対や分類修正を行えます。YouTube からの転載動画の区間連携にも対応しています。
- **ノード速度測定とローカルキャッシュ**：ブラウザー上で各ノードの応答速度を比較して切り替えられるほか、障害・制限時は端末に保存された直近 1 時間の区間データを利用できます。PC や NAS でのローカルミラー運用にも対応しています。

---

## 2. インストールと更新

| 配布方法 | 初回のインストール | 更新方法 |
| --- | --- | --- |
| **[Chrome ウェブストア][store]**（推奨） | 「Chrome に追加」を選び、開いている Bilibili の動画タブを再読み込みします。 | ストアで新版が公開されると Chrome が自動更新します。 |
| **[Chrome 用オフライン ZIP][chrome]** | `Chrome-community-stats.zip` を**移動しない固定フォルダー**に展開します。`chrome://extensions` で「デベロッパー モード」を有効にし、「パッケージ化されていない拡張機能を読み込む」から `manifest.json` が直下にあるフォルダーを選択します。 | ポップアップや設定画面に更新案内が表示されます。新しい ZIP を**同じフォルダーに上書き展開**し、`chrome://extensions` のカードで再読み込みボタンを押してから動画タブを更新してください。 |
| **[Firefox デスクトップテスト版][release]** | `Firefox-BilibiliSponsorBlock-Community-*.zip` をダウンロードし、デスクトップ版 Firefox 140 以降の `about:debugging#/runtime/this-firefox` から「一時的なアドオンを読み込む」で ZIP を選びます。 | 一時アドオンは Firefox 終了時に解除されます。ストア版の審査状況は Mozilla AMO を参照してください。 |

> **ヒント**：
> - ZIP 版を手動更新する際は、設定・許可リスト・コミュニティ ID を引き継ぐため、**削除せず同じフォルダーへ上書き**してください。
> - ストア版と ZIP 版の両方を入れている場合は、競合を避けるため**片方のみ有効**にしてください。
> - Edge・Safari などの対応状況は [互換性一覧](COMPATIBILITY.md) をご覧ください。

---

## 3. 1 分で動作確認と画面プレビュー

1. **サンプル動画で試す**：インストール後、[区間付きサンプル動画][demo]を開きます（`0:47` から再生開始）。既定の設定では、約 `0:51` で自動的に `1:05` 付近へ移動します（重複区間は 1 つの通知にまとめられます）。
2. **操作デモを見る**：[操作動画（MP4・約 10.4 MiB）](https://yingluom.github.io/demo.mp4) · [リポジトリ内ファイル](docs/media/demo.mp4)

### プレーヤーのポップアップ

<img src="docs/media/popup.png" alt="区間一覧、チャンネル許可リスト、設定ボタンを表示する拡張機能のポップアップ" width="320">

拡張機能アイコンから、スキップのオン／オフ、チャンネル許可リスト、各区間への投票・非表示・手動スキップ、「自分の貢献」や貢献カレンダーへアクセスできます。

### スキップルールの設定

[![カテゴリごとのスキップ動作とタイムラインの色を設定する画面](docs/media/settings.png)](docs/media/settings.png)

「設定 → 再生 → 区間設定」から、分類ごとの処理方法とカラーバーを設定できます。分類の説明を展開すると具体例を確認でき、変更は自動で保存されます。

### よく使う操作

| やりたいこと | 操作場所 |
| --- | --- |
| スキップ方式・早送り倍率・最短時間の変更 | 拡張機能「設定 → 再生」またはポップアップ |
| 直前のスキップを取り消す・区間一覧を見る | スキップ通知・再生バー・ポップアップ |
| 新規区間の投稿・投票・分類修正 | プレーヤーの投稿ボタン・通知・ポップアップ |
| 自分の投稿履歴と貢献カレンダーの確認 | ポップアップの「自分の貢献」または設定のサイドバー |
| 転載動画への YouTube 原典のひも付け | 動画説明欄横の連携ボタン（URL 一意性・パート・再生時間を検証） |
| 表示言語の切り替え（簡体字 / 繁体字 / English / 日本語） | 設定サイドバーの「拡張機能の言語」 |

---

## 4. ノード速度測定とローカル / NAS ミラー

- **公開ノード速度測定**：[速度測定ページ][speedtest]で公式サーバー・ローカルミラー・カスタムノードの `/api/ready` と区間検索遅延をブラウザーから計測し、最速 URL のコピーや遅延順 JSON の出力ができます。
- **設定画面からの切り替え**：「設定 → 詳細 → サーバー接続 → 接続先を比較」で計測後、そのまま「優先に設定」をクリックできます。
- **ローカル / LAN / NAS 読み取り専用ミラー**：[匿名区間スナップショット][archive]をダウンロードし、リポジトリのルートで以下を実行します：
  ```sh
  python scripts/local_mirror.py "public-skip-segments-2026-11-22.zip"
  ```
  LAN や NAS で複数端末から使う場合は `--host 0.0.0.0 --port 8765` を追加し、拡張機能の優先サーバーに `http://<LAN_IP>:8765/readonly` を指定してください。詳細は [ローカルミラー説明書](docs/local-mirror.md) を参照してください。

---

## 5. コミュニティ統計・ランキング・連絡先

- **[コミュニティ統計][stats-site]**：登録区間数、投稿者数、スキップ報告数、短縮時間、7日・14日の推移、カテゴリ別内訳を表示します。
- **[貢献ランキング][stats]**：投稿数・短縮時間・高評価・スキップ数・転載連携数での並び替えとカテゴリ絞り込みに対応。
- **[サービス稼働状況][status]**：現在の回線からの疎通確認と定期監視の履歴を確認できます。
- **[Telegram チャンネル](https://t.me/bilibiliadskip)**：リリース通知やメンテナンス案内を配信しています。

---

## 6. よくある質問とプライバシー

- **ZIP を上書きして再読み込みしても旧版のまま？** `chrome://extensions` で「詳細」を開き、読み込み元のフォルダーパスが上書き展開した場所（`manifest.json` が直下にある階層）と一致しているか確認してください。
- **別端末へコミュニティ ID と設定を引き継ぐには？** 「設定 → バックアップ」でメイン設定（`BilibiliSponsorBlockConfig_*.json`、コミュニティ ID と表示名を含む）をエクスポートしてください（下書きも移行したい場合はローカルデータもあわせてエクスポート）。移行先でインポートすると「自分の貢献」とランキング帰属が引き継がれます。
- **サンプル動画だけ動き、他の動画でスキップしない？** 拡張機能が有効か、スポンサー分類が自動スキップになっているか、チャンネルが許可リストに入っていないか確認してください。サンプルが動く場合、対象動画・パートにまだ区間が登録されていない可能性があります。
- **通信エラー・レート制限時の動作**：既定で同一パートの区間を端末に 1 時間キャッシュします。「設定 → 詳細」で管理・無効化できます。
- **プライバシーとライセンス**：照会時は BV 番号とパートのみ送信します（転載時は公開の原典 ID と再生時間を含む場合があります）。投稿・投票には端末生成のランダムな ID のハッシュを使用し、旧アカウントの個人データは移行しません。復元済み履歴データは `BV / CID / 開始・終了秒数 / category` のみを含み、CC BY-NC-SA 4.0 で提供されます。詳細は[プライバシー][privacy]をご覧ください。

不具合報告は[Issues][issues]へ、ブラウザーと拡張機能のバージョン、BV 番号とパート、再現手順を添えてお送りください（Cookie やトークンは含めないでください）。

---

## 7. ソースからのビルドとライセンス

**Node.js 20 以上**が必要です（ローカルミラーのテストには Python 3 を使用）：

```sh
npm ci
npm run build:chrome   # dist/ に出力されます
npm test               # ビルドと Jest 単体テストを実行
npm run lint           # ESLint チェック
```

Chrome・Edge・Firefox 向けビルドおよびソースアーカイブと `SHA256SUMS.txt` は [Releases][release] に公開されています。クライアント（[src/](src/)）、バックエンド（[worker/](worker/)）、ウェブサイト（[site/](site/)）のコードはすべて公開されています。

本プロジェクトは [hanydd/BilibiliSponsorBlock](https://github.com/hanydd/BilibiliSponsorBlock) と [SponsorBlock](https://github.com/ajayyy/SponsorBlock) を基盤に、独立したコミュニティが保守しています。

[クライアント GPL-3.0](LICENSE) · [Worker ライセンス](worker/LICENSE) · [データと帰属](https://yingluom.github.io/l) · [ロードマップ](ROADMAP.md) · [互換性一覧](COMPATIBILITY.md)

[store]: https://chromewebstore.google.com/detail/jknlpoolafhfiiokeflifkdkdpngmbbe
[release]: https://yingluom.github.io/r
[chrome]: https://yingluom.github.io/d
[demo]: https://yingluom.github.io/v
[stats]: https://yingluom.github.io/s
[stats-site]: https://yingluom.github.io/ja/c/
[site]: https://yingluom.github.io/ja/
[status]: https://yingluom.github.io/ja/u/
[speedtest]: https://yingluom.github.io/ja/n/
[issues]: https://yingluom.github.io/f
[archive]: https://yingluom.github.io/a/
[privacy]: https://yingluom.github.io/ja/privacy/
