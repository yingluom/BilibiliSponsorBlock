<p align="center">
  <img src="public/icons/IconSponsorBlocker256px.png" width="96" height="96" alt="空降助手 コミュニティ版" />
</p>

<h1 align="center">空降助手 · コミュニティ版</h1>

<p align="center">
  Bilibili のスポンサー区間・OP/ED・フォロー促しをコミュニティ情報で自動スキップ。倍速再生、投稿者別の固定 OP/ED、ワンクリック取り消し、ローカルミラーに対応。
</p>

<p align="center">
  <a href="https://bsbc.pages.dev/ch"><img src="https://img.shields.io/badge/Chrome%20%E3%82%B9%E3%83%88%E3%82%A2-%E3%82%A4%E3%83%B3%E3%82%B9%E3%83%88%E3%83%BC%E3%83%AB-215e50?style=flat-square&logo=googlechrome&logoColor=white" alt="Chrome ウェブストア" /></a>
  <a href="https://bsbc.pages.dev/fx"><img src="https://img.shields.io/badge/Firefox%20AMO-%E3%82%A4%E3%83%B3%E3%82%B9%E3%83%88%E3%83%BC%E3%83%AB-FF7139?style=flat-square&logo=firefoxbrowser&logoColor=white" alt="Firefox Add-ons" /></a>
  <a href="https://bsbc.pages.dev/ch"><img src="https://img.shields.io/badge/Microsoft%20Edge-%E3%82%A4%E3%83%B3%E3%82%B9%E3%83%88%E3%83%BC%E3%83%AB-0078D7?style=flat-square&logo=microsoftedge&logoColor=white" alt="Microsoft Edge" /></a>
  <a href="https://yingluom.github.io/r/"><img src="https://img.shields.io/badge/%E3%82%AA%E3%83%95%E3%83%A9%E3%82%A4%E3%83%B3%20ZIP-Chrome%20%2F%20Edge%20%2F%20Firefox-316c60?style=flat-square" alt="オフライン ZIP" /></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/License-GPL--3.0-486159?style=flat-square" alt="GPL-3.0" /></a>
</p>

<p align="center">
  <a href="README.md">简体中文</a> · <a href="README.zh-TW.md">繁體中文</a> · <a href="README.en.md">English</a> · <b>日本語</b>
</p>

<p align="center">
  <a href="https://yingluom.github.io/ja/">公式サイト</a> ·
  <a href="https://bsbc.pages.dev/v">動作デモ</a> ·
  <a href="https://yingluom.github.io/ja/c/">統計</a> ·
  <a href="https://bsbc.pages.dev/s">ランキング</a> ·
  <a href="https://yingluom.github.io/ja/n/">速度測定</a> ·
  <a href="https://yingluom.github.io/ja/u/">稼働状況</a> ·
  <a href="https://bsbc.pages.dev/f">不具合報告</a>
</p>

---

## 1. インストール

| ブラウザー | インストール | 更新と補足 |
| --- | --- | --- |
| **Chrome** | [**Chrome に追加**][ch] | インストール後に開いている Bilibili のタブを再読み込みします。 |
| **Firefox** | [**Firefox に追加**][fx] | デスクトップ 140 以降、Android 142 以降。GitHub の Firefox 用 ZIP はテスト用です。 |
| **Edge** | [**Chrome ウェブストアから追加**][ch] | デスクトップ版で利用できます。手動で導入する場合は下の Edge 用 ZIP を選びます。 |
| **手動インストール** | [Chrome ZIP][chrome] · [Edge ZIP][release] | 固定フォルダーに展開し、デベロッパーモードで `manifest.json` のあるフォルダーを読み込みます。 |

- **ストア版**は審査を経てストアに公開された後、ブラウザーが自動更新します。GitHub へのコミットや ZIP の公開だけでは更新されません。
- **手動版**の更新確認は毎日・毎週・オフから選べます。確認時にはダウンロードリンクが表示されます。拡張機能を削除せず、導入時と同じ種類の ZIP を元のフォルダーに上書きし、「再読み込み」を押してから動画のページを更新します。Edge 用 ZIP の 1.0.7.3 をお使いの場合は[リリース一覧][release]から `Edge-*.zip` を選んでください。

モバイル向けには、独立して運営されている [yzhao-iop/PiliPlus](https://github.com/yzhao-iop/PiliPlus) がコミュニティ API に対応しています。

---

## 2. 画面と機能

[サンプル動画][demo]（`0:47` から再生し、`0:51` 付近で `1:05` へスキップ）や[操作動画][demo-mp4]（[ローカル MP4](docs/media/demo.mp4)）で動作を確認できます。

- **スキップ通知**でカテゴリと残り時間を確認できます。`Enter` でスキップを取り消せます。投票、時刻の調整、通知の非表示もできます。
  [![スキップ通知カード](docs/media/skip-notice.png)](docs/media/skip-notice.png)
- **ポップアップ**で動画の区間を確認できます。「OP / ED ルール」を開くと、投稿者ごとにスキップする秒数を指定できます。設定は端末内に保存され、コミュニティ統計の対象外です。
  <p><img src="docs/media/popup.png" alt="拡張機能ポップアップと投稿者別 OP/ED 設定" width="340" /></p>
- **設定画面**ではカテゴリごとの自動スキップや倍速再生、タイムラインの色を変更できます。投稿者別のルール、許可リスト、転載動画の関連付けも管理できます。
  [![設定画面](docs/media/settings.png)](docs/media/settings.png)
- [コミュニティ統計](https://yingluom.github.io/ja/c/)で本日分と累計を確認できます。指標と期間（7 日または 14 日）を選び、アドレスバーの URL をコピーすると同じ表示を共有できます。投稿区間数、スキップ回数、節約時間は期間合計、投稿者数は記録のある日の平均です。日別 CSV では未記録日は空欄です。
- [稼働状況](https://yingluom.github.io/ja/u/)では端末からの接続と過去 24 時間のサーバー自己診断（48 回分）を別々に確認できます。異常や記録漏れがあるときは、履歴で「異常と未記録のみ」を選んで絞り込めます。[速度測定][speedtest] では選択した場合のみ既定のローカルミラーに接続します。
  [![公式サイト](docs/media/website.png)](docs/media/website.png)

> **開発版プレビュー**　以下の変更は [1.0.7.3][stable] には含まれていません。
>
> - 投稿メニューの「ガイドを読む」やカテゴリ横の「?」から、全 12 カテゴリの説明をオフラインで読めます。プレーヤーに戻っても下書きは残ります。
> - 転載動画では「概要欄から入力」を押すと、概要欄にある唯一の YouTube 動画が入力されます。入力だけで関連付けが公開されることはありません。転載元とパートを確認して「送信」を押してください。連携後は区間を手動で更新できます。
> - 設定の虫眼鏡から「オフライン」「接続先」「ショートカット」などを端末内で検索できます。↑ ↓ で選択し、Enter で移動、Esc で閉じます。
> - 「バックアップ」で ID とスキップ集計を個別に復元できます。オフラインデータの取り込み時には除外した重複件数を表示し、形式に誤りがあれば最初のエラー行を示して元のデータを保持します。
> - 動画を切り替えた際に前のエピソードの区間が残る問題と、Firefox で投稿の許可ボタンが反応しない問題を修正しました。

---

## 3. ノード速度測定とローカルミラー

- 「設定 → 試験機能 → キャッシュの管理」で[匿名スナップショット][archive]（2026-12-12 時点で 389,978 件）を読み込めます。通信障害やアクセス制限の際に自動で利用します。サーバーが該当区間なしと回答した場合は、その結果を優先します。
- [速度測定ページ][speedtest]で接続先を比較できます。「設定 → 詳細」のサーバー設定では、改行で区切った URL または JSON の一覧を一括で取り込めます。
- PC や NAS で読み取り専用サーバーを起動する手順は[ローカルミラーのガイド][mirror]をご覧ください。Firefox のカスタム接続先には HTTPS が必要です。ZIP を直接取り込むこともできます。

---

## 4. よくある質問とプライバシー

- **Firefox で投稿できない場合**　権限を求められたらポップアップまたは設定でコミュニティ貢献を有効にしてください。旧版では許可後も 502 が表示されることがあります。1.0.7.3 以降に更新し、動画ページを再読み込みしてください。解決しない場合はブラウザーと拡張機能のバージョン、エラーコード、再現手順を添えて[ご報告ください][report]。
- **設定のバックアップは公開しないでください。** コミュニティ ID や端末内のニックネームが含まれる場合があります。区間の共有には匿名データをお使いください。
- **「再読み込み」を押してもバージョンが変わらない場合**　このボタンはローカルファイルを読み直すだけです。`chrome://extensions` または `edge://extensions` の「詳細」で読み込み元を確認し、新しい `manifest.json` がそのフォルダーにあるか確認してください。
- **移行後に投稿数が 0 になった場合**　貢献記録が表示されている拡張機能は残してください。1.0.6 のメイン設定にはコミュニティ ID が含まれません。元の端末で「その他のデータ」から `OtherData` を書き出してください。1.0.7 以降は元の ID が残る端末でメイン設定を再度書き出す方法もあります。移行先のデータを先に保存してから、対応する項目で読み込みます。
- **[プライバシー][privacy]**　照会には動画とパートの ID を使います。転載動画の照合時には元の動画 ID と再生時間も送信する場合があります。投票と投稿にはコミュニティ ID を使います。スキップ集計の送信は設定で無効にできます。

### ID またはスキップ集計だけを移行する

開発ブランチでは「設定 → バックアップ → 別の端末に移行」を追加しました。項目が表示されない場合は上の手順をご利用ください。

1. 元の端末で「ID を書き出す」を選びます。移行先の ID も別途保存し、「バックアップを確認」を選びます。従来の `OtherData` や `Config` も端末内で確認できます。
2. 両方の端末で同じコミュニティサーバーを選び、ファイルと元の端末の照合コードが一致したら「ID だけを復元」を選びます。更新すると、投稿数や他の人のスキップ回数と短縮時間が両端末に反映されます。別々の ID の記録は合算されません。
3. 自分のスキップ回数はブラウザーに保存されます。メイン設定から「スキップ集計だけを復元」を選び、数値を確認して上書きできます。ID 専用ファイルには集計が含まれません。

コミュニティ ID がない場合、表示名・照合コード・旧ユーザー ID だけでは貢献記録を復元できません。バックアップやその内容を Issue に投稿しないでください。

---

## 5. ビルドと謝辞

Node.js 20 以降と Python 3 を用意します。CI では Node.js 24 を使用しています。`npm test` は Chrome 版をビルドしてから単体テストを実行します。

```sh
npm ci
npm test
```

[コミュニティ API](docs/community-api.md) · [サーバー](worker/README.md) · [ブラウザーテスト](docs/playwright-e2e.md) · [貢献ガイド](CONTRIBUTING.md)

[hanydd/BilibiliSponsorBlock](https://github.com/hanydd/BilibiliSponsorBlock) と [SponsorBlock](https://github.com/ajayyy/SponsorBlock) を基に独立コミュニティが保守しています。
[GPL-3.0](LICENSE) · [Worker ライセンス](worker/LICENSE) · [データライセンス](https://bsbc.pages.dev/l) · [ロードマップ](ROADMAP.md) · [互換性一覧](COMPATIBILITY.md)

[ch]: https://bsbc.pages.dev/ch
[fx]: https://bsbc.pages.dev/fx
[release]: https://github.com/yingluom/BilibiliSponsorBlock/releases/latest
[stable]: https://github.com/yingluom/BilibiliSponsorBlock/releases/tag/community-1.0.7.3
[chrome]: https://yingluom.github.io/d/
[demo]: https://bsbc.pages.dev/v
[demo-mp4]: https://yingluom.github.io/demo.mp4
[speedtest]: https://yingluom.github.io/ja/n/
[archive]: https://github.com/yingluom/BilibiliSponsorBlock/releases/tag/data-2026-12-12
[mirror]: docs/local-mirror.md
[privacy]: https://yingluom.github.io/ja/privacy/
[report]: https://bsbc.pages.dev/f
