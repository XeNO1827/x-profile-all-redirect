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
    // これにより通常プロフィールを経由せず、1回の遷移で /all を開く。
    anchor.href = allUrl.href;
  }

  function redirectProfileToAll() {
    const currentUrl = location.href;
    if (currentUrl === lastCheckedUrl) return;
    lastCheckedUrl = currentUrl;

    const url = getProfileAllUrl(currentUrl);
    if (!url) return;

    location.replace(url.href);
  }

  // 左クリック、中央クリック、新しいタブで開く操作などに先回りする。
  document.addEventListener("pointerdown", rewriteProfileLinkBeforeNavigation, true);
  document.addEventListener("click", rewriteProfileLinkBeforeNavigation, true);
  document.addEventListener("auxclick", rewriteProfileLinkBeforeNavigation, true);

  // 初回表示。
  redirectProfileToAll();

  // X内のリンク移動はページ再読込を伴わないため、History APIの変更を監視する。
  for (const method of ["pushState", "replaceState"]) {
    const original = history[method];
    history[method] = function (...args) {
      const result = original.apply(this, args);
      queueMicrotask(redirectProfileToAll);
      return result;
    };
  }

  window.addEventListener("popstate", redirectProfileToAll);
  window.addEventListener("hashchange", redirectProfileToAll);

  // History APIを捕捉できない場合の予備確認。
  setInterval(redirectProfileToAll, 200);
})();
