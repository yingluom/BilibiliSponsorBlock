[简体中文](README.md) · [繁體中文](README.zh-TW.md) · [English](README.en.md) · **日本語**

# 空降助手 コミュニティ版

Bilibili の動画で、コミュニティが登録したスポンサー区間、オープニングやエンディング、反応を促す呼びかけなどをスキップできます。カテゴリごとに自動スキップ、手動スキップ、ミュート、タイムラインへのマーカー表示を選べます。意図しないスキップは通知から取り消せます。

**[Chrome に追加](https://chromewebstore.google.com/detail/jknlpoolafhfiiokeflifkdkdpngmbbe)** · [安定版](https://yingluom.github.io/r) · [Chrome ZIP](https://yingluom.github.io/d) · [デモ動画](https://yingluom.github.io/v) · [サービス状況](https://yingluom.github.io/u) · [Telegram チャンネル](https://t.me/bilibiliadskip)

[コミュニティ統計](https://yingluom.github.io/ja/c/)では累計、7日・14日の推移、区間の分類を確認できます。

## 操作例

設定の「動作」から区間ごとの再生方法を選べます。分類の説明は必要なときに展開してください。統計ページでは直近7日間と14日間を切り替え、「日別の数値を表示」から各日の内訳を確認できます。

[操作動画を見る (MP4)](https://yingluom.github.io/demo.mp4) · [プレーヤーのポップアップと区間一覧](docs/media/popup.png) · [設定画面とカテゴリ別ルール](docs/media/settings.png)

## インストールと更新

[Chrome ウェブストア](https://chromewebstore.google.com/detail/jknlpoolafhfiiokeflifkdkdpngmbbe)では現在 **1.0.4** を配布しており、Chrome が自動で更新します。[GitHub リリース][release-version]では **1.0.6** を手動でインストールできます。GitHub が自動生成する `Source code` ではなく、下記の ZIP をダウンロードしてください。

| ブラウザー | インストール方法 |
| --- | --- |
| Chrome デスクトップ版 | [`Chrome-community-stats.zip`](https://yingluom.github.io/d) をダウンロードし、移動や削除をしないフォルダーに展開します。`chrome://extensions` で「デベロッパー モード」をオンにし、「パッケージ化されていない拡張機能を読み込む」から `manifest.json` が入っているフォルダーを選びます。 |
| Edge デスクトップ版 | [リリース][release-version]にある `Edge-BilibiliSponsorBlock-Community-1.0.6.zip` を展開します。`edge://extensions` で開発者モードをオンにし、`manifest.json` が入っているフォルダーを読み込みます。[Edge アドオンへの提出は見合わせています][edge-store]。 |
| Firefox デスクトップ版（140 以降） | 通常は [Mozilla アドオン](https://addons.mozilla.org/en-US/firefox/addon/bilibilisponsorblock-community/) からインストールしてください（現在は 0.18.0）。[GitHub の 1.0.6 ZIP][release-version] は未署名のテスト版です。`about:debugging#/runtime/this-firefox` から一時的に読み込み、Firefox の再起動後に読み込み直してください。配布先によってバージョン番号が異なり、ストア版には今回のバックアップ修正は含まれていません。 |
| Safari、Firefox Android 版 | Safari は[開発・テスト用](CONTRIBUTING.md)です。Firefox Android 版は動作未確認です。[対応状況](COMPATIBILITY.md)もご覧ください。 |

**Chrome または Edge の ZIP 版を更新するには：** 同じフォルダーに新しいファイルを上書きし、既存の拡張機能カードから再読み込みします。カードに表示されるバージョンを確認したら、開いている Bilibili のタブを更新してください。先にアンインストールする必要はなく、有効にするのは一つだけです。バージョンが変わらない場合は、拡張機能の詳細で読み込み先のフォルダーを確認してください。更新情報はプレーヤーのポップアップと設定画面で確認できます。

## 使い方

| 機能 | 操作 |
| --- | --- |
| 自動スキップ | 対応する区間があれば、再生中に自動でスキップします。通知から取り消せます。 |
| 投稿・修正 | プレーヤーのボタンで開始と終了を記録し、分類を選んで確認・投稿します。スキップ通知から投票や分類の修正ができます。 |
| 自分の貢献 | 拡張機能のポップアップから、最近の投稿、貢献カレンダー、ランキングを確認できます。 |
| 転載動画のひも付け | 動画説明欄の機能から YouTube の原典を指定します。説明欄にリンクが一意に記載され、パートと再生時間が一致する必要があります。 |

[サンプル動画で動作を確認](https://yingluom.github.io/v)。既定のスポンサー設定で 0:47 から再生すると、0:51 ごろに 1:05 へスキップします。通知から取り消して、元の区間に戻れることも確認できます。

サーバーの一時障害やリクエスト制限中は、同じ動画パートについて端末に保存した直近1時間の区間を使えます。ポップアップにキャッシュ使用が表示され、設定から無効にできます。

## スキップしないとき

拡張機能がオンで、スポンサー区間が自動スキップに設定され、チャンネルが許可リストに入っていないことを確認してください。確認用の動画だけ動く場合、別の動画やパートにはまだ区間がない可能性があります。更新後はページを再読み込みし、旧版と同時に有効になっていないか確認してください。

[Issues][issues] には、ブラウザーと拡張機能のバージョン、BV 番号とパート、再現手順と期待する結果を書いてください。Cookie、トークン、ブラウザーのログ全体は添付しないでください。

## データと開発

過去の区間データは順次復元しています。旧アカウントや個人順位は移行しません。新しい投稿は端末で生成したコミュニティ ID で集計します。元のデータベースや本番用の認証情報は含みません。

### ブラウザーを変える前にコミュニティ ID をバックアップ

1. 元のブラウザーで拡張機能の設定を開き、バックアップ／復元画面の「その他のデータをすべてインポート／エクスポート」からファイルに保存します。中国語表示では「导入/导出所有其他数据」です。
2. 新しいブラウザーや再インストール先で同じ項目を開き、保存した JSON ファイルを読み込みます。「自分の貢献」を開き、履歴と表示名を確認してください。

通常の設定をエクスポートしても、コミュニティ ID は含まれません。「その他のデータ」には、あなたの ID で投稿・投票できるインストール用の認証情報が含まれます。第三者と共有したり Issues に添付したりせず、大切に保管してください。コミュニティ ID を含まない古いバックアップでは、過去の貢献を復元できません。

### ビルドとテスト

Node.js 20 以上で `npm ci` を実行して依存パッケージをインストールし、`npm run build:chrome` で `dist/` にビルドします。`npm test` でビルドと単体テストを実行します。ブラウザーテストは [Playwright の手順](docs/playwright-e2e.md)、開発・公開は[開発ガイド](CONTRIBUTING.md)と[公開ガイド](docs/publishing.md)をご覧ください。[GitHub リリース][release-version]の添付ファイルには対応するソースと `SHA256SUMS.txt` が含まれています。[バックエンド](worker/) · [ウェブサイト](site/)

## ライセンスとクレジット

空降助手はコミュニティが独立してメンテナンスしています。不具合の報告、提案、リリース情報はこのリポジトリで管理しています。

[クライアント GPL-3.0](LICENSE) · [コミュニティ版の通知とクレジット](COMMUNITY-NOTICE.txt) · [ストア配布のライセンス](LICENSE-APPSTORE.txt) · [バックエンドのライセンス](worker/LICENSE) · [データの出典とライセンス](https://yingluom.github.io/l) · [公開データベースの説明](https://sponsor.ajay.app/database) · [ロードマップ](ROADMAP.md)

[issues]: https://yingluom.github.io/f
[release-version]: https://github.com/yingluom/BilibiliSponsorBlock/releases/tag/community-1.0.6
[edge-store]: https://github.com/yingluom/BilibiliSponsorBlock/issues/2
