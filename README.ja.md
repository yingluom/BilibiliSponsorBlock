<p align="center">
  <a href="https://yingluom.github.io/ja/#install" title="インストール"><img src="public/icons/IconSponsorBlocker256px.png" width="72" height="72" alt="空降助手 コミュニティ版" /></a>
</p>

<h1 align="center">空降助手 · コミュニティ版</h1>

<p align="center">
  視聴者が登録した区間をもとに、Bilibili のスポンサー紹介や OP・ED、高評価の呼びかけを自動でスキップ。<br />倍速で再生したり、<kbd>Enter</kbd> で元に戻したり、投稿者ごとに OP の長さを指定したりできます。
</p>

<p align="center">
  <a href="https://chromewebstore.google.com/detail/jknlpoolafhfiiokeflifkdkdpngmbbe" title="Chrome に追加"><img src="docs/media/chrome.png" width="24" height="24" align="middle" alt="" />&nbsp;<b>Chrome</b></a>&ensp;
  <a href="https://microsoftedge.microsoft.com/addons/detail/pchlimppjijogdbbpchdecmjkkhedlpb" title="Edge に追加"><img src="docs/media/edge.png" width="24" height="24" align="middle" alt="" />&nbsp;<b>Edge</b></a>&ensp;
  <a href="https://addons.mozilla.org/firefox/addon/bilibilisponsorblock-community/" title="Firefox に追加"><img src="docs/media/firefox.png" width="24" height="24" align="middle" alt="" />&nbsp;<b>Firefox</b></a>
</p>

<p align="center">
  <a href="docs/media/skip-notice.png"><img src="docs/media/skip-notice.png" alt="スキップ通知カード" width="420" /></a>
</p>

<p align="center">
  <b><a href="https://yingluom.github.io/demo.mp4">▶ 操作動画を見る</a></b> ·
  <a href="#1-インストール">インストール</a> ·
  <a href="https://yingluom.github.io/ja/">公式サイト</a> ·
  <a href="#5-開発に参加">開発に参加</a> ·
  <a href="https://bsbc.pages.dev/f">不具合を報告</a>
</p>

<p align="center">
  <a href="README.md">简体中文</a> · <a href="README.zh-TW.md">繁體中文</a> · <a href="README.en.md">English</a> · <b>日本語</b>
</p>

## 1. インストール

| ブラウザー | ストア版・自動更新 | 手動インストール（PC） |
| --- | --- | --- |
| **Chrome** | [**Chrome に追加**][ch] | [Chrome ZIP][chrome] |
| **Edge** | [**Edge に追加**][edge] | [Edge ZIP][edgezip] |
| **Firefox** | [**Firefox に追加**][fx] | ストア版を推奨。GitHub の ZIP はテスト専用です。 |

[配布ファイル・ソースコード・チェックサム](https://yingluom.github.io/r/) · [旧版からの移行](#id-とスキップ集計を復元する) · [プライバシー][privacy]

- **ストア版**　各ストアでの審査と公開が済むと、ブラウザーが自動で更新します。GitHub のリリースだけでは更新されません。Firefox は PC 版 140 以降、Android 版 142 以降が対象です。
- **ZIP 版の導入**　上の表か[このリポジトリのリリースページ][release]から入手し、`SHA256SUMS.txt` と照合します。固定のフォルダーに展開し、`chrome://extensions` または `edge://extensions` で開発者モードを有効にして、`manifest.json` があるフォルダーを読み込みます。
- **ZIP 版の更新**　先にバックアップを取ります。拡張機能を削除せず、**導入時と同じ種類**の ZIP を元のフォルダーに上書きし、「再読み込み」を押して動画ページを更新してください。更新確認ではダウンロードリンクを表示します。毎日・毎週・オフから選べます。

**Edge で Chrome のリンクが表示される場合**　Chrome ウェブストア経由の拡張機能は引き続き同じストアから更新されます。[1.0.7.3][previous] の Edge 用 ZIP からは、手動で [Edge 用 ZIP][edgezip] を選んでください。1.0.8 以降、Edge ストア版は Microsoft Edge アドオンに移動し、Edge 用 ZIP の更新確認では Edge 用だけを案内します。

モバイル向けには、独立して運営されている [yzhao-iop/PiliPlus](https://github.com/yzhao-iop/PiliPlus) がコミュニティ API に対応しています。

---

## 2. 画面と機能

### 1.0.8 の主な変更点

- **動画の切り替え**　エピソードやパートを切り替えると、各動画の区間を読み込みます。国際版のレイアウトでサイドバーが隠れる問題を修正しました。タイムアウト時には再試行するか、閉じてブラウザーのツールバーから開けます。
- **転載動画**　概要欄の YouTube 動画が 1 件なら「概要欄から入力」で取り込めます。入力だけで関連付けは公開されません。転載元とパートを確認してから送信してください。連携後は区間を手動で更新できます。
- **投稿と設定**　下書きを残したまま全 12 カテゴリの説明をオフラインで読めます。設定は端末内で検索でき、↑ ↓ で選択、Enter で移動、Esc で閉じます。Firefox で投稿の許可ボタンが反応しない問題も修正しました。
- **バックアップとオフラインデータ**　ID と自分のスキップ集計を別々に復元できます。オフラインデータの読み込み時に除外した重複件数を表示し、形式が不正な場合は最初のエラー行を示して元のデータを保持します。

<p>
  <a href="https://yingluom.github.io/ja/c/">統計</a> ·
  <a href="https://bsbc.pages.dev/s">ランキング</a> ·
  <a href="https://yingluom.github.io/ja/n/">速度測定</a> ·
  <a href="https://yingluom.github.io/ja/u/">稼働状況</a>
</p>

導入後、[サンプル動画][demo]を `0:47` から再生します。初期設定では `0:51` ごろに `1:05` までスキップします。見直すには通知が出ている間に `Enter` を押してください。[操作動画の MP4](docs/media/demo.mp4) もリポジトリ内にあります。

- **スキップ通知**にはカテゴリと残り時間が表示されます。区間への投票や開始・終了位置の微調整もできます。
- **ポップアップ**で動画の区間を確認できます。「OP / ED ルール」を開くと、投稿者ごとにスキップする秒数を指定できます。設定は端末内に保存され、コミュニティ統計の対象外です。
  <p><img src="docs/media/popup.png" alt="拡張機能ポップアップと投稿者別 OP/ED 設定" width="340" /></p>
- **設定画面**ではカテゴリごとの自動スキップや倍速再生、タイムラインの色を変更できます。投稿者別のルール、許可リスト、転載動画の関連付けも管理できます。
  [![設定画面](docs/media/settings.png)](docs/media/settings.png)
- [コミュニティ統計](https://yingluom.github.io/ja/c/)で本日分と累計を確認できます。指標と期間（7 日または 14 日）を選び、アドレスバーの URL をコピーすると同じ表示を共有できます。投稿区間数、スキップ回数、節約時間は期間合計、投稿者数は記録のある日の平均です。日別 CSV では未記録日は空欄です。
- [稼働状況](https://yingluom.github.io/ja/u/)では端末からの接続と過去 24 時間のサーバー自己診断（48 回分）を別々に確認できます。異常や記録漏れがあるときは、履歴で「異常と未記録のみ」を選んで絞り込めます。
  [![公式サイト](docs/media/website.png)](docs/media/website.png)

---

## 3. オフライン区間データとノードの速度測定

[オフライン ZIP を取得](https://yingluom.github.io/ja/data/) · [予備の配布先](https://bsbc.pages.dev/data/) · [出典と検証用ファイル][archive]

2026-12-12 時点の匿名化済み区間データ 389,978 件を、障害やアクセス制限時に利用できます。動画の再生には通信が必要です。サーバーが正常に「該当区間なし」と返した場合はその結果を優先します。

- **正式版 1.0.8**　ZIP をダウンロードし、「設定 → 試験機能 → キャッシュの管理 → ZIP / CSV を取り込む」を選びます。独自のデータは先に書き出してください。
- **開発ブランチ**　「取得して検証」を押すと、ZIP を取得して SHA-256 を照合します。失敗時は予備の配布先を試します。手動での取り込みも可能です。ポップアップでは同じカテゴリで時刻の近い区間をまとめて表示し、展開して個別に確認できます。
- **接続先の選択**　[速度測定ページ][speedtest]を開くとメインサーバーのみ測定します。ローカルや追加したノードは手動で測定でき、URL の保存は任意です。「設定 → 詳細」で改行区切りの URL や JSON の一覧を取り込めます。自前のサーバーについては[ローカルミラーのガイド][mirror]をご覧ください。Firefox のカスタム接続先には HTTPS が必要です。

---

## 4. よくある質問とプライバシー

- **Firefox で投稿できない場合**　権限を求められたらポップアップまたは設定でコミュニティ貢献を有効にしてください。旧版では許可後も 502 が表示されることがあります。1.0.7.3 以降に更新し、動画ページを再読み込みしてください。解決しない場合はブラウザーと拡張機能のバージョン、エラーコード、再現手順を添えて[ご報告ください][report]。
- **「再読み込み」を押してもバージョンが変わらない場合**　このボタンはローカルファイルを読み直すだけです。`chrome://extensions` または `edge://extensions` の「詳細」で読み込み元を確認し、新しい `manifest.json` がそのフォルダーにあるか確認してください。
- **[プライバシー][privacy]**　照会には動画とパートの ID を使います。転載動画の照合時には元の動画 ID と再生時間も送信する場合があります。投票と投稿にはコミュニティ ID を使います。スキップ集計の送信は設定で無効にできます。

### ID とスキップ集計を復元する

端末の変更や ZIP 版からストア版への移行時は、貢献記録が表示される元の拡張機能を残してください。移行先の 1.0.8 以降で「設定 → バックアップ → 別の端末に移行」を開き、現在のデータを保存してから「バックアップを確認」を選びます。ファイルの確認は端末内で行います。

| 移行元のバージョン | 移行元で保存するファイル |
| --- | --- |
| 1.0.6 | ID の移行には「その他のデータ」から `OtherData` を保存します。`Config` には自分のスキップ集計が含まれる場合がありますが、ID は含まれません。 |
| 1.0.7 以降 | 元の ID が残っている端末で `Config` または `OtherData` を改めて書き出します。 |
| 1.0.8 以降 | ID だけを移す場合は「ID を書き出す」を使えます。専用の `Identity` ファイルにはスキップ集計は含まれません。 |

- **投稿数や他の人の短縮時間**　両端末で同じコミュニティサーバーを選びます。ファイルと元の端末の照合コードを比べ、「ID だけを復元」から「貢献記録を更新」に進みます。すでに同じ ID なら更新だけで済みます。復元すると現在のサーバーの ID とローカルの表示名が置き換わります。別々の ID の貢献記録は合算できません。
- **自分のスキップ回数と短縮時間**　元の端末の `Config` を確認して「スキップ集計だけを復元」を選びます。確定すると現在の値がバックアップの値で上書きされ、合算はされません。

**バックアップは自分だけで保管してください。** 表示名、照合コード、旧ユーザー ID だけでは失った ID を復元できません。ID ファイル、バックアップ、コピーした設定内容、照合コード、Cookie を Issue やチャットに投稿しないでください。

---

## 5. 開発に参加

- **区間を登録する**　未登録のスポンサー紹介を見つけたら、プレーヤーで開始・終了位置とカテゴリを指定し、プレビューで確認してから投稿します。登録済みの区間には投票できます。
- **不具合を報告する**　まず[既存の Issue][issues] を確認してください。[新しい報告][report]にはブラウザーと拡張機能のバージョン、再現手順、該当する BV 番号・パート・再生位置を添えてください。コミュニティ ID、バックアップ、個人情報が写った画像は公開しないでください。
- **改善に協力する**　翻訳の修正、テストの追加、インストール手順の改善も歓迎します。このリポジトリの `community-maintained` ブランチに向けてプルリクエストを送ってください。

お役に立てたら **Star** を付けていただけるとうれしいです。後から見つけやすくなります。

## 6. ビルドと謝辞

Node.js 20 以降と Python 3 を用意します。CI では Node.js 24 を使用しています。`npm test` は Chrome 版をビルドしてから単体テストを実行します。

```sh
npm ci
npm test
```

[コミュニティ API](docs/community-api.md) · [サーバー](worker/README.md) · [ブラウザーテスト](docs/playwright-e2e.md) · [貢献ガイド](CONTRIBUTING.md)

[hanydd/BilibiliSponsorBlock](https://github.com/hanydd/BilibiliSponsorBlock) と [SponsorBlock](https://github.com/ajayyy/SponsorBlock) を基に独立コミュニティが保守しています。
[GPL-3.0](LICENSE) · [Worker ライセンス](worker/LICENSE) · [データライセンス](https://bsbc.pages.dev/l) · [ロードマップ](ROADMAP.md) · [互換性一覧](COMPATIBILITY.md) · [ブラウザーのアイコン](https://github.com/alrra/browser-logos/tree/58881b84c4d73adc03c06fa2c275a7abee02d935/src)

[ch]: https://chromewebstore.google.com/detail/jknlpoolafhfiiokeflifkdkdpngmbbe
[edge]: https://microsoftedge.microsoft.com/addons/detail/pchlimppjijogdbbpchdecmjkkhedlpb
[fx]: https://addons.mozilla.org/firefox/addon/bilibilisponsorblock-community/
[release]: https://github.com/yingluom/BilibiliSponsorBlock/releases/latest
[previous]: https://github.com/yingluom/BilibiliSponsorBlock/releases/tag/community-1.0.7.3
[chrome]: https://yingluom.github.io/d/
[edgezip]: https://yingluom.github.io/ez/
[demo]: https://bsbc.pages.dev/v
[speedtest]: https://yingluom.github.io/ja/n/
[archive]: https://github.com/yingluom/BilibiliSponsorBlock/releases/tag/data-2026-12-12
[mirror]: docs/local-mirror.md
[privacy]: https://yingluom.github.io/ja/privacy/
[report]: https://bsbc.pages.dev/f
[issues]: https://github.com/yingluom/BilibiliSponsorBlock/issues
