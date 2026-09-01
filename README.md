# X Profile All Redirect

[日本語](#日本語) | [English](#english)

## 日本語

Xの通常プロフィールページを開いたとき、自動的に「すべて」タブのURLへ切り替えるChrome拡張機能です。

```text
https://x.com/elonmusk
        ↓
https://x.com/elonmusk/all
```

### 特徴

* X内の通常プロフィールURLを自動的に`/all`へ切り替えます。
* ページ全体を再読み込みせず、Xの画面内でURLと表示を切り替えます。
* ブラウザバック時に、元のタイムラインのスクロール位置を維持します。
* URLを直接入力した場合やブックマークから開いた場合にも対応します。
* 個別ポスト、返信、メディア、検索、通知、メッセージなどのページは変更しません。
* 閲覧履歴やアカウント情報などの収集・外部送信は行いません。

### インストール方法

1. [Releases](https://github.com/XeNO1827/x-profile-all-redirect/releases)から最新版を開きます。
2. `Assets`にある`Source code (zip)`をダウンロードします。
3. ZIPファイルを展開します。
4. Chromeで`chrome://extensions/`を開きます。
5. 右上の「デベロッパー モード」をオンにします。
6. 「パッケージ化されていない拡張機能を読み込む」を押します。
7. 展開したフォルダを選択します。

### 更新方法

1. 最新版の`Source code (zip)`をダウンロードして展開します。
2. `chrome://extensions/`を開きます。
3. 旧版の拡張機能を削除します。
4. 新しく展開したフォルダを読み込みます。

GitHub版はChrome Web Store版ではないため、自動更新されません。

### プライバシー

この拡張機能は、次の情報を収集・保存・送信しません。

* 閲覧履歴
* Xのアカウント情報
* Cookie
* 投稿内容
* 個人情報

外部サーバーへの通信、アクセス解析、広告表示も行いません。現在開いているXまたはTwitterのURLを確認し、通常プロフィールURLだけを`/all`へ切り替えます。

### 注意事項・免責事項

* 本拡張機能の利用は、利用者ご自身の責任で行ってください。
* 本拡張機能の利用または利用不能に起因して生じた不具合、損害、データの消失、その他の問題について、作者は責任を負いません。
* X（旧Twitter）は頻繁に仕様や画面構成を更新します。そのため、本拡張機能が動作しなくなる、意図しない動作をする、または修正が必要になる場合があります。
* Xが通常プロフィールで「すべて」の投稿を標準表示する以前の仕様へ戻した場合、`/all`への切り替えは不要になる可能性があります。その場合は、本拡張機能を無効化または削除してください。
* 本拡張機能はX Corp.とは無関係の非公式ツールです。
* 不具合報告は[Issues](https://github.com/XeNO1827/x-profile-all-redirect/issues)へお願いします。ログイン情報、Cookie、個人情報は投稿しないでください。

* Buy me a coffeeリンク https://buymeacoffee.com/rhythmtowel

## English

A Chrome extension that automatically switches regular X profile pages to the **All** timeline.

```text
https://x.com/elonmusk
        ↓
https://x.com/elonmusk/all
```

### Features

* Automatically switches regular X profile URLs to`/all`.
* Updates the route inside X without reloading the entire document.
* Preserves the previous timeline's scroll position when using the browser Back button.
* Supports directly opened profile URLs and bookmarks.
* Leaves posts, replies, media, search, notifications, messages, and other non-profile pages unchanged.
* Does not collect or transmit user data.

### Installation

1. Open the latest version on the [Releases](https://github.com/XeNO1827/x-profile-all-redirect/releases) page.
2. Download`Source code (zip)`from`Assets`.
3. Extract the ZIP file.
4. Open`chrome://extensions/`in Chrome.
5. Enable **Developer mode**.
6. Click **Load unpacked**.
7. Select the extracted folder.

GitHub releases installed in this way do not update automatically.

### Privacy

This extension does not collect, store, or transmit:

* Browsing history
* X account information
* Cookies
* Post contents
* Personal information

It does not use external communication, analytics, or advertising. It only checks the current X or Twitter URL and switches regular profile URLs to`/all`.

### Disclaimer

Use this extension at your own risk. The author is not responsible for any malfunction, loss, damage, data loss, or other issue arising from use of, or inability to use, this extension.

X (formerly Twitter) frequently changes its features and user interface. These changes may cause the extension to stop working, behave unexpectedly, or require maintenance.

If X restores the previous default behavior of showing all posts on regular profile pages, switching to`/all`may no longer be necessary. Disable or remove the extension in that case.

This project is unofficial and is not affiliated with, endorsed by, or sponsored by X Corp. X and Twitter are trademarks of their respective owners.

Buy me a coffee link https://buymeacoffee.com/rhythmtowel

## Changelog

### v1.0.2

* Removed the hard`location.replace()`page reload.
* Switched profile URLs to`/all`inside the current history entry.
* Preserved the previous timeline's scroll position when using the browser Back button.
* Retained direct-URL and bookmark support.

### v1.0.0

* Initial release.

## License

This project is licensed under the [MIT License](LICENSE).
