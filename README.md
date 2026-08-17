# X Profile All Redirect

[日本語](#日本語) | [English](#english)

## 日本語

Xの通常プロフィールページを開いたとき、自動的に「すべて」タブのURLへ移動するChrome拡張機能です。

```text
https://x.com/elonmusk
        ↓
https://x.com/elonmusk/all
```

X内でプロフィールリンクをクリックした場合にも対応します。個別ポスト、返信、メディア、検索、通知、メッセージなどのページは変更しません。

### インストール（GitHub版）

1. [Releases](https://github.com/XeNO1827/x-profile-all-redirect/releases) から最新版のZIPをダウンロードします。
2. ZIPを展開します。
3. Chromeで `chrome://extensions/` を開き、右上の「デベロッパー モード」をオンにします。
4. 「パッケージ化されていない拡張機能を読み込む」を選び、展開したフォルダを指定します。

### プライバシー

- 閲覧履歴、アカウント情報、Cookie、投稿内容を収集しません。
- 外部サーバーへの通信、広告表示、解析機能はありません。
- 現在開いているX/TwitterのURLを確認し、通常プロフィールURLだけを `/all` に置き換えます。

### 注意事項・免責事項

- 本拡張機能の利用は、利用者ご自身の責任で行ってください。本拡張機能の利用または利用不能に起因して生じた、いかなる不具合、損害、データの消失その他の問題についても、作者は責任を負いません。
- X（旧Twitter）は頻繁に仕様や画面構成を更新します。そのため、本拡張機能が動作しなくなる、意図しないページへ移動する、または修正・更新が必要になる場合があります。
- X側が通常プロフィールで「すべて」の投稿を標準表示する以前の仕様へ戻した場合、`/all` への自動移動は不要になる可能性があります。その場合は、本拡張機能を無効化または削除してください。
- 本拡張機能はX Corp.とは無関係の非公式ツールです。
- 不具合報告は[Issues](https://github.com/XeNO1827/x-profile-all-redirect/issues)へお願いします。ログイン情報、Cookie、個人情報は投稿しないでください。

## English

A Chrome extension that automatically redirects a regular X profile page to its **All** timeline.

```text
https://x.com/elonmusk
        ↓
https://x.com/elonmusk/all
```

It also supports navigation within the X web application. Individual posts, replies, media, search, notifications, messages, and other non-profile pages are left unchanged.

### Privacy

- No browsing history, account data, cookies, or post contents are collected.
- No external communication, advertising, or analytics is used.
- The extension only checks the current X/Twitter URL and redirects regular profile URLs to `/all`.

### Disclaimer

Use this extension at your own risk. The author is not responsible for any malfunction, loss, damage, data loss, or other issue arising from use of, or inability to use, this extension.

X (formerly Twitter) frequently changes its features and user interface. These changes may cause the extension to stop working, redirect unexpectedly, or require maintenance. If X restores the previous default behavior of showing all posts on profile pages, redirecting to `/all` may no longer be necessary; disable or remove the extension in that case.

This project is unofficial and is not affiliated with, endorsed by, or sponsored by X Corp. X and Twitter are trademarks of their respective owners.

## License

This project is licensed under the [MIT License](LICENSE).
