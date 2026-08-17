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

  let lastCheckedUrl = "";

  function redirectProfileToAll() {
    const currentUrl = location.href;
    if (currentUrl === lastCheckedUrl) return;
    lastCheckedUrl = currentUrl;

    const url = new URL(currentUrl);
    const parts = url.pathname.split("/").filter(Boolean);

    // 通常のプロフィールURL /ユーザー名（末尾スラッシュを含む）のみを対象にする。
    if (parts.length !== 1) return;

    const username = parts[0];
    if (!/^[A-Za-z0-9_]{1,15}$/.test(username)) return;
    if (RESERVED_PATHS.has(username.toLowerCase())) return;

    url.pathname = `/${username}/all`;
    location.replace(url.href);
  }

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
  setInterval(redirectProfileToAll, 200);
})();
