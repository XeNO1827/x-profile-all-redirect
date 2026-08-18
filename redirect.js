(() => {
  "use strict";

  // Xで使われている主要な予約パス。これらはプロフィールとして扱わない。
  const RESERVED_PATHS = new Set([
    "about", "account", "articles", "communities", "compose", "download",
    "explore", "followers", "following", "grok", "hashtag", "help", "home",
    "i", "intent", "jobs", "lists", "login", "logout", "messages",
    "notifications", "premium", "privacy", "search", "settings", "share",
    "signup", "tos", "verified"
  ]);

  const X_HOSTS = new Set([
    "x.com", "www.x.com", "twitter.com", "www.twitter.com"
  ]);

  let lastCheckedUrl = "";

  function getProfileAllUrl(value) {
    let url;
    try {
      url = new URL(value, location.href);
    } catch {
      return null;
    }

    if (url.protocol !== "https:") return null;
    if (!X_HOSTS.has(url.hostname.toLowerCase())) return null;

    const parts = url.pathname.split("/").filter(Boolean);

    // 通常のプロフィールURL /ユーザー名（末尾スラッシュを含む）のみを対象にする。
    if (parts.length !== 1) return null;

    const username = parts[0];
    if (!/^[A-Za-z0-9_]{1,15}$/.test(username)) return null;
    if (RESERVED_PATHS.has(username.toLowerCase())) return null;

    url.pathname = `/${username}/all`;
    return url;
  }

  function getEventAnchor(event) {
    if (typeof event.composedPath === "function") {
      for (const node of event.composedPath()) {
        if (node instanceof HTMLAnchorElement && node.href) return node;
      }
    }

    return event.target instanceof Element
      ? event.target.closest("a[href]")
      : null;
  }

  function rewriteProfileLinkBeforeNavigation(event) {
    const anchor = getEventAnchor(event);
    if (!anchor) return;

    const allUrl = getProfileAllUrl(anchor.href);
    if (!allUrl) return;

    // Xが画面遷移を処理する前にリンク先を変更する。
    anchor.href = allUrl.href;
  }

  function routeProfileToAll() {
    const currentUrl = location.href;
    if (currentUrl === lastCheckedUrl) return;
    lastCheckedUrl = currentUrl;

    const url = getProfileAllUrl(currentUrl);
    if (!url) return;

    // ドキュメントを再読み込みせず、Xが作成した現在の履歴項目だけを
    // /all に置き換える。直前ページとスクロール状態を残す。
    const state = history.state;
    history.replaceState(state, "", url.href);
    window.dispatchEvent(new PopStateEvent("popstate", { state }));
  }

  // Xが操作を処理する前にプロフィールリンクを書き換える。
  document.addEventListener(
    "pointerdown",
    rewriteProfileLinkBeforeNavigation,
    true
  );
  document.addEventListener(
    "click",
    rewriteProfileLinkBeforeNavigation,
    true
  );
  document.addEventListener(
    "auxclick",
    rewriteProfileLinkBeforeNavigation,
    true
  );

  // URLを直接入力した場合の初回処理。
  routeProfileToAll();

  // 拡張機能側から確認できるHistory API変更を監視する。
  for (const method of ["pushState", "replaceState"]) {
    const original = history[method];

    history[method] = function (...args) {
      const result = original.apply(this, args);
      queueMicrotask(routeProfileToAll);
      return result;
    };
  }

  window.addEventListener("popstate", routeProfileToAll);
  window.addEventListener("hashchange", routeProfileToAll);

  // Xの内部遷移を拡張機能側から捕捉できない場合の予備確認。
  setInterval(routeProfileToAll, 200);
})();
