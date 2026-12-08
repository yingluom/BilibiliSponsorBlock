[简体中文](README.md) · [繁體中文](README.zh-TW.md) · [English](README.en.md) · **日本語**

# 空降助手 コミュニティ版

Bilibili の動画で、コミュニティが登録したスポンサー区間を自動でスキップします。

**[Chrome に追加](https://chromewebstore.google.com/detail/jknlpoolafhfiiokeflifkdkdpngmbbe)** · [安定版](https://yingluom.github.io/r) · [Chrome ZIP](https://yingluom.github.io/d) · [デモ動画](https://yingluom.github.io/v) · [サービス状況](https://yingluom.github.io/u)
 · [Telegram チャンネル](https://t.me/bilibiliadskip)
プレーヤー内のポップアップで更新を確認でき、設定から手動でも確認できます。GitHub の Firefox ZIP は未署名のデスクトップ向けテストビルドです。[対応状況](COMPATIBILITY.md)もご覧ください。

[コミュニティ統計](https://yingluom.github.io/ja/c/)では累計、7日・14日の推移、区間の分類を確認できます。

## 操作例

設定の「動作」から区間ごとの再生方法を選べます。分類の説明は必要なときに展開してください。統計ページでは直近7日間と14日間を切り替え、「日別の数値を表示」から各日の内訳を確認できます。

[操作動画を見る (MP4)](https://yingluom.github.io/demo.mp4) · [プレーヤーのポップアップと区間一覧](docs/media/popup.png) · [設定画面とカテゴリ別ルール](docs/media/settings.png)

## インストールと更新

ストア版は Chrome が自動更新します。ZIP 版は元のフォルダーに上書きして再読み込みしてください。

バージョン 1.0.4 は [Chrome ウェブストア](https://chromewebstore.google.com/detail/jknlpoolafhfiiokeflifkdkdpngmbbe) からインストールできます。手動でインストールする場合は上記の Chrome ZIP をご利用ください。

### ZIP で手動インストール・更新

1. **`Chrome-community-stats.zip`** をダウンロードし、残しておけるフォルダに解凍します。GitHub が自動生成する `Source code` ではありません。
2. `chrome://extensions` を開き、「デベロッパー モード」をオンにして「パッケージ化されていない拡張機能を読み込む」を選びます。
3. `manifest.json` が直接入っているフォルダを選びます。旧版が入っている場合は、どちらか一方だけ有効にしてください。サーバーの設定は不要です。

**更新：** 同じフォルダ内のファイルを差し替え、拡張機能カードの再読み込みボタンを押して、Bilibili のタブを更新します。ローカル設定を初期化したい場合を除き、先に削除する必要はありません。

## 使い方

| 機能 | 操作 |
| --- | --- |
| 自動スキップ | 対応する区間があれば、再生中に自動でスキップします。通知から取り消せます。 |
| 投稿・修正 | プレーヤーのボタンで開始と終了を記録し、分類を選んで確認・投稿します。スキップ通知から投票や分類の修正ができます。 |
| 自分の貢献 | 拡張機能のポップアップから、最近の投稿、貢献カレンダー、ランキングを確認できます。 |
| 転載動画のひも付け | 動画説明欄の機能から YouTube の原典を指定します。説明欄にリンクが一意に記載され、パートと再生時間が一致する必要があります。 |

[サンプル動画で動作を確認](https://yingluom.github.io/v)。47秒から再生すると、既定の設定では約51秒から65秒へ自動で移動します。

サーバーの一時障害やリクエスト制限中は、同じ動画パートについて端末に保存した直近1時間の区間を使えます。ポップアップにキャッシュ使用が表示され、設定から無効にできます。

## スキップしないとき

拡張機能がオンで、スポンサー区間が自動スキップに設定され、チャンネルが許可リストに入っていないことを確認してください。確認用の動画だけ動く場合、別の動画やパートにはまだ区間がない可能性があります。更新後はページを再読み込みし、旧版と同時に有効になっていないか確認してください。

[Issues][issues] には、ブラウザーと拡張機能のバージョン、BV 番号とパート、再現手順と期待する結果を書いてください。Cookie、トークン、ブラウザーのログ全体は添付しないでください。

## データと開発

過去の区間データは順次復元しています。旧アカウントや個人順位は移行しません。新しい投稿は端末で生成したコミュニティ ID で集計します。元のデータベースや本番用の認証情報は含みません。

Node.js 20 以上で `npm ci`、`npm run build:chrome` を実行すると `dist/` に出力されます。`npm test` はビルドと単体テストを実行します。配布ページには対応するソースと `SHA256SUMS.txt` があります。[バックエンド](worker/) · [ウェブサイト](site/)

## 原版とライセンス

非公式コミュニティ版 — [hanydd/BilibiliSponsorBlock](https://github.com/hanydd/BilibiliSponsorBlock). 過去の区間データは順次復元しています。旧アカウントは移行しません。

[GPL-3.0](LICENSE) · [Worker](worker/LICENSE) · [Data](https://yingluom.github.io/l) · [SponsorBlock](https://sponsor.ajay.app/database)

[issues]: https://yingluom.github.io/f
