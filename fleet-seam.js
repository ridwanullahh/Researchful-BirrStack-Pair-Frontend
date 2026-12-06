// BismiLLAH Ar-Rahman Ar-Roheem. Ash-hadu an laa ilaaha illa-Llah wahdaHu lasharikalaHu,
// wa ash-hadu anna Muhammadan Abduhu wa Rasooluh. Laa hawla wa laa quwwata illaa biLLAH.
//
// Researchful — BirrStack fleet seam (pure-static Pages plane).
//
// Rewrites every relative /api/* transport (fetch, XHR, EventSource, WebSocket)
// to the BirrStack fleet mount (window.__RF_RUNTIME__.API_BASE, generated into
// /app-config.js at package time). Attaches the fleet bearer token (localStorage
// 'rf_bearer') on every rewritten call. No-op on the Node/SSR tier (no
// app-config.js → no API_BASE) so hash parity stays intact.
//
// Also exposes window.__RF_SEAM__ (token + api helper + session cache + shell
// params) used by the layouts' inline guards and the pages' client hydration
// scripts.
(function () {
  'use strict';

  var RUNTIME = null;
  try { RUNTIME = window.__RF_RUNTIME__ || null; } catch (e) { RUNTIME = null; }
  var API_BASE = (RUNTIME && RUNTIME.API_BASE) ? String(RUNTIME.API_BASE).replace(/\/+$/, '') : '';
  var ON_STATIC_TIER = !!API_BASE; // Node tier ships no app-config.js → seam sleeps

  var TOKEN_KEY = 'rf_bearer';
  var sessionCache = null;        // { user } | null
  var sessionPromise = null;      // in-flight /api/auth/me
  var sessionWaiters = [];

  // BismiLLAH (2026-11-26 auth-resilience ROOT FIX, owner directive "ensure no
  // network error during auth at all — it occurs on some devices"): the bearer
  // token now has a STORAGE FALLBACK CHAIN — localStorage -> cookie -> ''.
  // On storage-restricted browsers (iOS private mode quotas, hardened privacy
  // extensions) localStorage throws or silently fails; the session then died
  // on the next page load and every auth surface degraded to Guest. The cookie
  // mirror keeps the token reachable client-side (token() reads it and sets the
  // Authorization header explicitly — fetches stay credentials:'omit' so the
  // wildcard-ACAO hard block never applies).
  function cookieGet(key) {
    try {
      var hit = document.cookie.match(new RegExp('(?:^|; )' + key + '=([^;]*)'));
      return hit ? decodeURIComponent(hit[1]) : '';
    } catch (e) { return ''; }
  }
  function cookieSet(key, value) {
    try {
      if (value) document.cookie = key + '=' + encodeURIComponent(value) + '; path=/; secure; samesite=lax; max-age=2592000';
      else document.cookie = key + '=; path=/; secure; samesite=lax; max-age=0';
    } catch (e) { /* storage fully denied — in-memory only */ }
  }
  var memToken = '';
  function token() {
    try {
      var v = localStorage.getItem(TOKEN_KEY);
      if (v) return v;
    } catch (e) { /* fall through */ }
    try {
      var s = window.sessionStorage && sessionStorage.getItem(TOKEN_KEY);
      if (s) return s;
    } catch (e) { /* fall through */ }
    var c = cookieGet(TOKEN_KEY);
    if (c) return c;
    return memToken;
  }
  function setToken(t) {
    memToken = t ? String(t) : '';
    try {
      if (t) localStorage.setItem(TOKEN_KEY, String(t));
      else localStorage.removeItem(TOKEN_KEY);
    } catch (e) { /* storage denied — fall through to cookie/session mirrors */ }
    try {
      if (t) sessionStorage.setItem(TOKEN_KEY, String(t));
      else sessionStorage.removeItem(TOKEN_KEY);
    } catch (e) { /* storage denied — fall through to cookie mirror */ }
    cookieSet(TOKEN_KEY, t ? String(t) : '');
  }
  function clearToken() { setToken(''); }

  // ── URL rewrite ──────────────────────────────────────────────────────────
  function rewriteUrl(url) {
    if (!ON_STATIC_TIER) return url;
    try {
      if (typeof url !== 'string') url = String(url);
      if (url.charAt(0) === '/') {
        if (url === '/api' || url.indexOf('/api/') === 0 || url.indexOf('/api?') === 0) {
          return API_BASE + url;
        }
      }
      // Same-origin absolute URLs (rare) also ride the seam.
      if (typeof location !== 'undefined' && url.indexOf(location.origin + '/api') === 0) {
        return API_BASE + url.slice(location.origin.length);
      }
    } catch (e) { /* fall through */ }
    return url;
  }

  // Normalize the fleet error envelope { error: { code, message } } back to the
  // hash's original flat shape { error: message, code } so every existing
  // client branch (err.error / err.code) keeps working verbatim.
  function normalizeErrorBody(body) {
    if (body && typeof body === 'object' && body.error && typeof body.error === 'object') {
      return { error: body.error.message || 'Request failed', code: body.error.code || 'ERROR', requestId: body.error.requestId };
    }
    return body;
  }

  // ── fetch patch ──────────────────────────────────────────────────────────
  // Non-ok JSON responses are normalized from the fleet envelope shape
  // { error: { code, message } } to the hash's flat shape { error: message,
  // code } — the same contract seam.api honors — so EVERY page branch that
  // reads data.error as a string keeps working verbatim (no [object Object]).
  function normalizeResponse(res) {
    try {
      if (res && res.status && !res.ok) {
        var ct = '';
        try { ct = res.headers.get('content-type') || ''; } catch (e) { ct = ''; }
        if (ct.indexOf('application/json') !== -1 && res.clone) {
          return res.clone().json().catch(function () { return null; }).then(function (body) {
            if (body && body.error && typeof body.error === 'object') {
              var flat = normalizeErrorBody(body);
              return new Response(JSON.stringify(flat), {
                status: res.status,
                headers: { 'content-type': 'application/json' }
              });
            }
            return res;
          });
        }
      }
    } catch (e) { /* fall through */ }
    return res;
  }
  var origFetch = window.fetch ? window.fetch.bind(window) : null;
  if (origFetch) {
    window.fetch = function (input, init) {
      try {
        if (ON_STATIC_TIER && typeof input === 'string') {
          var rewritten = rewriteUrl(input);
          if (rewritten !== input) {
            init = init ? Object.assign({}, init) : {};
            // BismiLLAH (owner directive — auth network errors on some devices,
            // ROOT FIX): the static tier previously sent credentials:'include'.
            // The fleet answers CORS with the WILDCARD origin, and browsers
            // HARD-BLOCK credentialed requests against
            // 'Access-Control-Allow-Origin: *' — every auth call surfaced as
            // "Network error / Failed to fetch" on stricter browsers. Auth on
            // the static tier is the DETERMINISTIC Bearer token (localStorage),
            // not cookies (SameSite keeps cookies off pages.dev anyway).
            init.credentials = 'omit';
            // BismiLLAH (multipart upload fix, live battle 2026-11-26): the
            // implicit JSON content-type OVERRODE the browser's auto-generated
            // multipart boundary for FormData bodies — every dataset upload
            // (analytics agent) hit the fleet as application/json and died with
            // 400 'No file uploaded'. Body types the browser must self-describe
            // (FormData / Blob / URLSearchParams / binary / stream) now pass
            // through WITHOUT a forced content-type; string bodies keep the
            // JSON default exactly as before.
            var bodyAsIs = init.body && typeof FormData !== 'undefined' && (init.body instanceof FormData || init.body instanceof URLSearchParams || init.body instanceof Blob || init.body instanceof ArrayBuffer || (typeof ArrayBuffer.isView === 'function' && ArrayBuffer.isView(init.body)) || (typeof ReadableStream !== 'undefined' && init.body instanceof ReadableStream));
            var headers = new Headers(init.headers || (init.body && !bodyAsIs ? { 'content-type': 'application/json' } : {}));
            var t = token();
            if (t && !headers.has('Authorization')) headers.set('Authorization', 'Bearer ' + t);
            init.headers = headers;
            input = rewritten;
            return origFetch(input, init).then(normalizeResponse);
          }
        }
      } catch (e) { /* fall through to native */ }
      return origFetch(input, init);
    };
  }

  // ── XHR patch ────────────────────────────────────────────────────────────
  var OrigOpen = window.XMLHttpRequest && window.XMLHttpRequest.prototype.open;
  if (OrigOpen) {
    window.XMLHttpRequest.prototype.open = function (method, url) {
      var rewritten = rewriteUrl(url);
      var args = Array.prototype.slice.call(arguments);
      args[1] = rewritten;
      var ret = OrigOpen.apply(this, args);
      if (ON_STATIC_TIER && rewritten !== url) {
        try { this.withCredentials = false; } catch (e) { /* ignore */ }
        var t = token();
        if (t) { try { this.setRequestHeader('Authorization', 'Bearer ' + t); } catch (e) { /* ignore */ } }
      }
      return ret;
    };
  }

  // ── EventSource patch (GET /api/lounge/sse is public; token via query when present) ──
  var OrigES = window.EventSource;
  if (OrigES) {
    window.EventSource = function (url, cfg) {
      var rewritten = rewriteUrl(String(url));
      if (ON_STATIC_TIER && rewritten !== url) {
        var t = token();
        if (t) rewritten += (rewritten.indexOf('?') === -1 ? '?' : '&') + 'access_token=' + encodeURIComponent(t);
        try { cfg = Object.assign({}, cfg || {}, { withCredentials: false }); } catch (e) { cfg = cfg; }
      }
      return new OrigES(rewritten, cfg);
    };
    window.EventSource.prototype = OrigES.prototype;
  }

  // ── WebSocket patch (defensive — none in the hash tree today) ────────────
  var OrigWS = window.WebSocket;
  if (OrigWS) {
    window.WebSocket = function (url, protocols) {
      try {
        var u = new URL(String(url), location.href);
        if (ON_STATIC_TIER && u.pathname.indexOf('/api') === 0) {
          u.protocol = API_BASE.indexOf('https://') === 0 ? 'wss:' : 'ws:';
          u.host = API_BASE.replace(/^https?:\/\//, '').replace(/\/+$/, '');
          var t = token();
          if (t) u.searchParams.set('access_token', t);
          return protocols !== undefined ? new OrigWS(u.toString(), protocols) : new OrigWS(u.toString());
        }
      } catch (e) { /* fall through */ }
      return protocols !== undefined ? new OrigWS(url, protocols) : new OrigWS(url);
    };
    window.WebSocket.prototype = OrigWS.prototype;
  }

  // ── window.__RF_SEAM__ — helpers used by guards + page hydration scripts ──
  function resolveSession() {
    if (!ON_STATIC_TIER) return Promise.resolve(null);
    if (sessionPromise) return sessionPromise;
    sessionPromise = origFetch(API_BASE + '/api/auth/me', {
      // BismiLLAH (owner network-error ROOT FIX): no credentialed mode — Bearer
      // token only (wildcard ACAO + include = browser hard block).
      credentials: 'omit',
      headers: (function () { var h = {}; var t = token(); if (t) h['Authorization'] = 'Bearer ' + t; return h; })(),
    })
      .then(function (r) { return r.ok ? r.json() : { user: null }; })
      .then(function (body) {
        sessionCache = body && body.user ? { user: body.user } : null;
        sessionWaiters.splice(0).forEach(function (fn) { try { fn(sessionCache); } catch (e) {} });
        try { document.dispatchEvent(new CustomEvent('rf:session', { detail: sessionCache })); } catch (e) {}
        return sessionCache;
      })
      .catch(function () { sessionCache = null; return null; })
      .then(function (s) { sessionPromise = null; return s; });
    return sessionPromise;
  }

  function api(path, opts) {
    opts = opts || {};
    var init = {
      method: opts.method || 'GET',
      // BismiLLAH (owner network-error ROOT FIX): Bearer-only transport.
      credentials: 'omit',
      headers: Object.assign({}, opts.headers || {}),
    };
    if (opts.body !== undefined && opts.body !== null) {
      init.body = typeof opts.body === 'string' ? opts.body : JSON.stringify(opts.body);
      if (!init.headers['content-type']) init.headers['content-type'] = 'application/json';
    }
    var t = token();
    if (t && !init.headers['Authorization']) init.headers['Authorization'] = 'Bearer ' + t;
    return origFetch(API_BASE + path, init).then(function (res) {
      return res.text().then(function (text) {
        var body = null;
        try { body = text ? JSON.parse(text) : null; } catch (e) { body = { error: 'Invalid response from the fleet' }; }
        if (!res.ok) {
          body = normalizeErrorBody(body) || { error: ('HTTP ' + res.status) };
          var err = new Error(body.error || ('HTTP ' + res.status));
          err.status = res.status;
          err.code = body.code || 'ERROR';
          err.body = body;
          throw err;
        }
        return body;
      });
    });
  }

  window.__RF_SEAM__ = {
    onStaticTier: ON_STATIC_TIER,
    API_BASE: API_BASE,
    token: token,
    setToken: setToken,
    clearToken: clearToken,
    me: resolveSession,
    sessionSync: function () { return sessionCache; },
    onSession: function (fn) {
      if (sessionCache) { try { fn(sessionCache); } catch (e) {} }
      sessionWaiters.push(fn);
    },
    api: api,
    normalizeErrorBody: normalizeErrorBody,
    // Auth redirect helpers for the inline layout guards.
    redirectToSignin: function (reason) {
      var here = location.pathname + location.search;
      location.href = '/signin?reason=' + encodeURIComponent(reason || 'session-expired') + '&redirect=' + encodeURIComponent(here);
    },
    redirectToAdminLogin: function (reason) {
      location.href = '/admin-login?reason=' + encodeURIComponent(reason || 'session-expired');
    },
    // Shell-twin params: the packager injects window.__SHELL_PATTERN__ (e.g.
    // '/app/steps/:param') into every dynamic-route shell twin; THIS parses
    // location.pathname against it — the client-side replacement for
    // Astro.params on the pure-static tier. For nested patterns both params
    // share the generic name ':param' (later segments overwrite) — resolve
    // nested ids POSITIONALLY from location.pathname instead.
    shellParams: function () {
      var pattern = window.__SHELL_PATTERN__;
      if (!pattern) return {};
      try {
        var ruleSegs = String(pattern).split('/').filter(Boolean);
        var curSegs = location.pathname.split('/').filter(Boolean);
        var params = {};
        if (ruleSegs.length === curSegs.length) {
          for (var i = 0; i < ruleSegs.length; i++) {
            if (ruleSegs[i].charAt(0) === ':') params[ruleSegs[i].slice(1)] = decodeURIComponent(curSegs[i] || '');
          }
          return params;
        }
        // Fallback: align from the right (rule tail match).
        var n = Math.min(ruleSegs.length, curSegs.length);
        for (var j = 0; j < n; j++) {
          var rs = ruleSegs[ruleSegs.length - 1 - j];
          var cs = curSegs[curSegs.length - 1 - j];
          if (rs && rs.charAt(0) === ':') params[rs.slice(1)] = decodeURIComponent(cs || '');
        }
        return params;
      } catch (e) { return {}; }
    },
  };

  // ── 405 ROOT FIX (owner directive): /api/... NAVIGATIONS ─────────────────
  // Anchor links whose href is a relative /api/... path (Google sign-in,
  // /api/auth/signout, /api/export/my-data, certificate downloads, webinar
  // registration) perform TOP-LEVEL DOCUMENT NAVIGATIONS — fetch/XHR seams
  // never see them — so they hit the STATIC origin (no such route) and CF
  // Pages answers 405/404. This click-capture (capture phase, before the
  // browser navigates) routes those navigations to the FLEET origin:
  //   • data-signout links: POST /api/auth/signout via the seam (bearer
  //     attached), clear the token, then land on /signin;
  //   • everything else: same-path navigation on the fleet origin (the fleet
  //     serves GET downloads and OAuth initiates; the bearer rides via the
  //     query when present so downloads stay authorized).
  document.addEventListener('click', function (ev) {
    if (!ON_STATIC_TIER) return;
    try {
      var a = ev.target && ev.target.closest ? ev.target.closest('a[href]') : null;
      if (!a || ev.defaultPrevented || ev.button !== 0 || ev.metaKey || ev.ctrlKey || ev.shiftKey || ev.altKey) return;
      var href = a.getAttribute('href') || '';
      if (!href || href.charAt(0) !== '/') return;
      if (!(href === '/api' || href.indexOf('/api/') === 0 || href.indexOf('/api?') === 0)) return;
      ev.preventDefault();
      if (a.hasAttribute('data-signout')) {
        api('/api/auth/signout', { method: 'POST' }).catch(function () {});
        clearToken();
        try { localStorage.removeItem('rf_bearer'); } catch (e) {}
        setTimeout(function () { location.href = '/signin?reason=signed-out'; }, 150);
        return;
      }
      var target = API_BASE + href;
      var t = token();
      if (t) target += (target.indexOf('?') === -1 ? '?' : '&') + 'access_token=' + encodeURIComponent(t);
      location.href = target;
    } catch (e) { /* let the browser proceed natively */ }
  }, true);

  // ── 405 ROOT FIX 2 (owner directive): NATIVE FORM SUBMISSIONS ────────────
  // The fetch/XHR seams never see native <form method="POST" action="/api/...">
  // submissions (mentorship booking, academy enrollment, challenge registration
  // + submissions, bibliography export) — on the static tier they POST to the
  // STATIC origin and CF Pages answers 405. This capture-phase submit handler
  // rewrites the form's action to the FLEET origin in place (method, enctype,
  // multipart file inputs and field values all preserved — the browser submits
  // natively). The bearer rides via the query so authed submissions stay
  // authorized.
  document.addEventListener('submit', function (ev) {
    if (!ON_STATIC_TIER) return;
    try {
      var form = ev.target;
      if (!form || form.tagName !== 'FORM') return;
      var action = form.getAttribute('action') || '';
      if (!action || action.charAt(0) !== '/') return;
      if (!(action === '/api' || action.indexOf('/api/') === 0 || action.indexOf('/api?') === 0)) return;
      // BismiLLAH (SIGNOUT ROOT FIX 2026-11-26): the user-menu modal signs out
      // via a NATIVE <form method="POST" action="/api/auth/signout">. The
      // native navigation lands on the fleet origin (raw JSON or a redirect to
      // a fleet-hosted /signin that does not exist) and the localStorage
      // bearer SURVIVED (only the cookie session died) — so the user came
      // back "still signed in". Signout forms now take the deterministic
      // in-place path: POST via the seam api() (bearer attached), clearToken()
      // so the 7-day JWT dies WITH the session, then land on the SITE's
      // /signin?reason=signed-out.
      if (action.indexOf('/api/auth/signout') === 0) {
        ev.preventDefault();
        api('/api/auth/signout', { method: 'POST' }).catch(function () {});
        clearToken();
        try { localStorage.removeItem('rf_bearer'); } catch (e2) {}
        try { sessionStorage.removeItem('rf_bearer'); } catch (e3) {}
        setTimeout(function () { location.href = '/signin?reason=signed-out'; }, 150);
        return;
      }
      var target = API_BASE + action;
      var t = token();
      if (t) target += (target.indexOf('?') === -1 ? '?' : '&') + 'access_token=' + encodeURIComponent(t);
      form.setAttribute('action', target);
      // no preventDefault — the native submission continues to the fleet origin
    } catch (e) { /* let the browser proceed natively */ }
  }, true);

  // ── GUEST-IDENTITY ROOT FIX (owner directive) ────────────────────────────
  // The static build bakes the server-side session stub (name "Guest") into
  // every shell. The layout guards resolve the REAL session but never wrote
  // it back into the identity chrome — so a fully authenticated admin kept
  // reading "Guest" in the user menu. This hydrator rewrites the identity DOM
  // (name / email / avatar initials + header avatar) whenever the session
  // resolves, on every layout, from the single shared seam.
  function initialsOf(name) {
    return String(name || 'U').trim().split(/\s+/).map(function (w) { return w.charAt(0); }).slice(0, 2).join('').toUpperCase() || 'U';
  }
  function hydrateIdentity(s) {
    try {
      var user = s && s.user;
      if (!user) return;
      var name = user.name || 'Account';
      var email = user.email || '';
      var inits = initialsOf(name);
      var seen = 0;
      document.querySelectorAll('.um-name').forEach(function (el) { el.textContent = name; seen++; });
      document.querySelectorAll('.um-email').forEach(function (el) { if (email) el.textContent = email; seen++; });
      document.querySelectorAll('.um-avatar > span').forEach(function (el) { el.textContent = inits; seen++; });
      document.querySelectorAll('.avatar-initials').forEach(function (el) { el.textContent = inits; seen++; });
      // BismiLLAH (identity-chrome completeness, 2026-11-26): the Agent pages
      // (deep research / analytics) and the Edu shells render their avatar
      // initials through their own classes — the earlier hydrator missed them,
      // so those headers kept the baked "Guest" stub initials for a signed-in
      // user (the residual guest-class report).
      document.querySelectorAll('.ag-avatar-initials').forEach(function (el) { el.textContent = inits; seen++; });
      document.querySelectorAll('.edu-avatar-initials').forEach(function (el) { el.textContent = inits; seen++; });
      // BismiLLAH (identity-chrome completeness round 3, live battle 2026-11-26):
      // the ADMIN shell (AdminLayout topbar avatar + profile menu) and the Edu
      // profile drawer render their identity through yet more classes — a fully
      // authenticated Platform Admin still read "Guest" inside /admin and the
      // Edu drawer. Hydrate them too.
      document.querySelectorAll('.admin-avatar').forEach(function (el) { el.textContent = inits; seen++; });
      document.querySelectorAll('.admin-profile-name').forEach(function (el) { el.textContent = name; seen++; });
      document.querySelectorAll('.admin-profile-role').forEach(function (el) { el.textContent = (String(user.role || 'admin') === 'admin') ? 'Admin' : 'Member'; seen++; });
      document.querySelectorAll('.profile-menu-name').forEach(function (el) { el.textContent = name; seen++; });
      document.querySelectorAll('.profile-menu-email').forEach(function (el) { if (email) el.textContent = email; seen++; });
      document.querySelectorAll('.edu-profile-avatar').forEach(function (el) { el.textContent = inits; seen++; });
      document.querySelectorAll('.edu-profile-name').forEach(function (el) { el.textContent = name; seen++; });
      document.querySelectorAll('.edu-profile-email').forEach(function (el) { if (email) el.textContent = email; seen++; });
      if (seen) document.documentElement.setAttribute('data-identity-hydrated', '1');
    } catch (e) { /* identity is cosmetic — never break the page */ }
  }
  document.addEventListener('rf:session', function (ev) { hydrateIdentity(ev && ev.detail); });
  document.addEventListener('rf:session-ready', function (ev) { hydrateIdentity(ev && ev.detail); });
  // Late hydrators: the layout guard may resolve BEFORE this IIFE registers
  // (or a page resolves via onSession) — poll briefly for already-known state.
  if (sessionCache) hydrateIdentity(sessionCache);
  setTimeout(function () { if (sessionCache) hydrateIdentity(sessionCache); }, 600);
  window.__RF_SEAM__.onSession(function (s) { hydrateIdentity(s); });
})();

// SubhanaLLAH, WalhamduliLLAH, Walaailaaha-illa-ALLAH.
