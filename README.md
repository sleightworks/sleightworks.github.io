# HomeRec — Video & TV SideView の代わりに使えるスマホ向けアプリ（Android 版。iPhone・iPad 版も準備中）

**HomeRec（ホームレック）** は、家の **Sony の BD レコーダー** と **ブラビア** を、スマホ・タブレットから操作するアプリです（いまは Android 版。iPhone・iPad 版も公開の準備中）。
2027 年 3 月 30 日にサービスを終える「Video & TV SideView」の代わりとして、個人の開発者（sleightworks）が作っています。

- サイト（使い方・よくある質問）: https://sleightworks.github.io/homerec/
- SideView との違い: https://sleightworks.github.io/homerec/sideview.html
- 対応機種: https://sleightworks.github.io/homerec/devices.html
- 更新履歴: https://sleightworks.github.io/homerec/changes.html
- **Android 版は、[Google Play](https://play.google.com/store/apps/details?id=dev.sleightworks.homerec) で事前登録を受け付けています**（iPhone・iPad 版は、App Store での公開の準備を進めています）。モニターの募集は終了しました（ご応募ありがとうございました）: https://sleightworks.github.io/homerec/tester.html

> HomeRec は Sony とは関係の無い、非公式のアプリです。「Sony」「BRAVIA」「Video & TV SideView」は Sony グループの商標です。

## できること

| 機能 | HomeRec | メモ |
|---|---|---|
| 番組表（地デジ・BS・CS・BS4K） | ○ | レコーダーが受信した番組表を使います |
| 録画予約・変更・取り消し | ○ | 録画モード・録画先・毎回録画 |
| 外出先からの録画予約 | ○ | 家に置くもう 1 台のスマホ・タブレット（Android 端末を推奨。iPhone・iPad は確認中）と Google アカウントを使います（メーカーのサーバーは使いません） |
| 録画一覧（保護・削除・番組ごとのまとめ） | ○ | 本体の HDD・USB HDD |
| 録画の再生の操作（テレビに映す） | ○ | シーク・チャプター・10 秒戻し・15 秒送り |
| レコーダー・ブラビアのリモコン | ○ | テレビのアプリの起動・入力の切り替えも |
| テレビの USB HDD の録画・予約 | ○ | USB HDD 録画に対応したブラビア |
| おまかせ録画（キーワード録画）の条件 | ○ | |
| 番組リマインダー（通知） | ○ | 好きな出演者・[新] などが番組表に出たら通知 |
| 録画をスマホで見る（宅内・外出先の視聴、おでかけ転送） | × | 再生アプリ（DiXiM Play など）をお使いください |

番組表はレコーダーから取得するので、テレビだけの場合は、番組表と予約は使えません（リモコンは使えます）。

## 動作を確認した機種

- レコーダー: BDZ-FBT2000、BDZ-FBT3000、BDZ-ET2200、BDZ-EW510、BDZ-ZW1900
- テレビ（ブラビア）: KDL-46W900A、XRJ-50X90J、KJ-55X9000E、KJ-43X83L
- ホームシアター: BDV-N1WL（リモコンの操作）
- スマホ・タブレット: Android 9 以上（iPhone・iPad 版は公開の準備中）

機種ごとの確認できたことは [対応機種](https://sleightworks.github.io/homerec/devices.html) にあります。
確認できた機種は、**モニターの皆さんのご協力で増えています**（BDZ-FBT3000・BDZ-ET2200・BDZ-ZW1900・XRJ-50X90J・KJ-55X9000E・KJ-43X83L は、ご協力くださった方の機器で確認しました）。

### 載っていない機種について

HomeRec は、Sony が公開しているテレビの操作の資料、家電の共通の通信のしくみ（DLNA・UPnP）、公開されているオープンソースの事例と、実際の機器での確認をもとに作っています。
そのため、同じしくみを使う Sony の BD レコーダー・ブラビアなら、**基本の機能（番組表・録画予約・録画一覧・リモコン）は使える見込み**です（確認していない機種は、保証はできません）。
対象の目安は、Video & TV SideView のサービス終了の時点で SideView と連携できた機種（レコーダーは 2012 年 11 月以降の発売）です。2012 年 10 月以前に発売のレコーダーは、Sony が 2023 年に SideView との連携を終えた機種で（[Sony のお知らせ](https://www.sony.jp/bd/info2/20230531.html)）、レコーダーの仕様により使えない機能があることがあります。
動いたこと・動かなかったことを教えていただければ、対応機種の一覧を増やしていきます。

nasne（ナスネ）には、まだ対応していません。対応に向けて、[ご協力いただける方をお待ちしています](https://sleightworks.github.io/homerec/tester.html#nasne)。

## これからのこと

- **iPhone・iPad 版も、App Store での公開の準備を進めています**。公開したら [更新履歴](https://sleightworks.github.io/homerec/changes.html) でお知らせします
- 対応機種は、モニターの皆さんと確認しながら増やしていきます

## 安心して使っていただくために

- 開発者のサーバーはありません。アプリは家のレコーダー・テレビと直接やり取りします
- 外からの予約のデータは、利用者自身の Google ドライブに暗号化（AES-GCM）して置きます
- 新しいバージョンのたびに、部品の脆弱性の点検（SCA）・コードの点検（SAST）・1,000 件を超える自動テストを通しています
- [プライバシーポリシー](https://sleightworks.github.io/homerec/privacy.html)

## よくある質問

**Q. Video & TV SideView が終わったあと、ソニーのレコーダーをスマホで操作するアプリはありますか？**
A. HomeRec は、SideView の代わりとして作っているスマホ向けのアプリです（いまは Android 版。iPhone・iPad 版も公開の準備中）。番組表・録画予約・録画一覧・リモコン・外出先からの録画予約を、1 つのアプリで使えます。

**Q. 外出先から、ソニーのブルーレイレコーダーに録画予約できますか？**
A. できます。家に置いたもう 1 台のスマホ・タブレット（Android 端末を推奨。iPhone・iPad は確認中。使っていないものでかまいません）が「家の中継」になり、外のスマホからの予約をレコーダーに入れます。メーカーのサーバーは使いません。

**Q. 録画をスマホで見られますか？**
A. HomeRec には再生の機能がありません。DiXiM Play などの再生アプリをお使いください。

**Q. ブラビア（テレビ）だけでも使えますか？**
A. リモコン（電源・音量・アプリの起動・入力の切り替えなど）は使えます。番組表はレコーダーから読むので、テレビだけの場合、番組表と予約は使えません。

**Q. SideView で入れた予約は消えますか？**
A. 予約はレコーダーの中にあるので消えません。HomeRec の予約一覧にも、そのまま出ます。

**Q. 料金はかかりますか？**
A. 無料で使えます。Android 版は画面に広告が出ます（機器を登録してから 30 分は広告なしで試せます）。有料オプション「広告を無効にする」（買い切り）を購入すると、広告が出なくなり、ホーム画面のウィジェットが使え、起動時の画面や家の中継の確認の間隔も選べるようになります（レコーダーは、アプリの画面の上にある電源ボタンでも起こせます）。モニターに参加した方には、有料オプションを無料で使えるコードをお届けします。

**Q. iPhone で使えますか？**
A. いまは Android 版（9 以上）です。iPhone・iPad 版は、App Store での公開の準備を進めています。できることは、ほぼ Android 版と同じです（外からのリモート予約の「家の中継」は、いまは Android の端末。iPhone・iPad は確認中です）。

ほかの質問は [よくある質問](https://sleightworks.github.io/homerec/faq.html) にあります。

## このリポジトリについて

このリポジトリは、HomeRec の紹介サイト（GitHub Pages）を置く場所です。アプリのソースコードは公開していません。
お問い合わせ・ご要望は [お問い合わせ](https://sleightworks.github.io/homerec/contact.html) からお願いします。
