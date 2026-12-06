// Bismillah Ar-Rahman Ar-Raheem.
// Global toast notification system — injected into all app pages.
// Usage: window.rf.toast('message', 'success|error|info|warning');
//        window.rf.loading(true|false); // show/hide global preloader

(function() {
  // Toast container
  const toastContainer = document.createElement('div');
  toastContainer.id = 'rf-toast-container';
  toastContainer.style.cssText = 'position:fixed;bottom:80px;left:50%;transform:translateX(-50%);z-index:9999;display:flex;flex-direction:column;gap:8px;pointer-events:none;max-width:calc(100% - 32px);';
  document.body?.appendChild(toastContainer);

  // Preloader overlay
  const preloader = document.createElement('div');
  preloader.id = 'rf-preloader';
  preloader.style.cssText = 'position:fixed;inset:0;z-index:9998;display:none;align-items:center;justify-content:center;background:rgba(255,255,255,0.7);backdrop-filter:blur(4px);';
  preloader.innerHTML = '<div style="width:40px;height:40px;border:3px solid rgba(5,179,77,0.2);border-top-color:#05B34D;border-radius:50%;animation:rf-spin 0.8s linear infinite;"></div>';
  document.body?.appendChild(preloader);

  // Add spin animation
  const style = document.createElement('style');
  style.textContent = '@keyframes rf-spin{to{transform:rotate(360deg)}}@keyframes rf-toast-in{from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:translateY(0)}}@keyframes rf-toast-out{from{opacity:1;transform:translateY(0)}to{opacity:0;transform:translateY(20px)}}';
  document.head?.appendChild(style);

  // Global rf object
  window.rf = window.rf || {};

  window.rf.toast = function(message, type) {
    type = type || 'info';
    var colors = {
      success: '#05B34D',
      error: '#DC4445',
      info: '#3A8EE6',
      warning: '#F2B91C'
    };
    var toast = document.createElement('div');
    toast.style.cssText = 'pointer-events:auto;padding:12px 20px;border-radius:10px;font-size:14px;font-weight:500;color:#fff;max-width:400px;box-shadow:0 8px 24px rgba(0,0,0,0.15);animation:rf-toast-in 0.3s ease-out;background:' + (colors[type] || colors.info) + ';';
    toast.textContent = message;
    toastContainer.appendChild(toast);
    setTimeout(function() {
      toast.style.animation = 'rf-toast-out 0.3s ease-in forwards';
      setTimeout(function() { toast.remove(); }, 300);
    }, 3000);
  };

  window.rf.loading = function(show) {
    preloader.style.display = show ? 'flex' : 'none';
  };

  // ── BismiLLAH: resilient transport core ──────────────────────────────────
  // The fleet (Render free tier) spins down when idle; the first request after
  // an idle window can be held for tens of seconds, or bounced by the edge as
  // 502/503/504 while the instance boots. A bare fetch + res.json() turns every
  // one of those into a spurious "Network error" even though the network is
  // fine and the request would succeed seconds later. This core:
  //   1. parses bodies safely (text + JSON.parse — never throws on empty/HTML),
  //   2. retries ONLY transport-class failures (fetch throw, 502, 503, 504)
  //      with escalating backoff — business 4xx responses are never retried,
  //   3. surfaces an honest "server is waking up" state during retries and
  //      only reports a genuine network error after the final attempt.
  var WAKE_CODES = { 502: 1, 503: 1, 504: 1 };
  var WAKE_DELAYS = [1500, 3000, 5000, 8000];
  var MAX_RETRIES = 4;

  function sleep(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }

  function parseBody(res) {
    return res.text().then(function (t) {
      if (!t) return null;
      try { return JSON.parse(t); } catch (e) { return { raw: t }; }
    }).catch(function () { return null; });
  }

  function errorText(data, res) {
    if (data && data.error) {
      if (typeof data.error === 'string') return data.error;
      if (data.error && data.error.message) return data.error.message;
    }
    if (res && res.status) return 'Request failed (HTTP ' + res.status + '). Please try again.';
    return 'Request failed. Please try again.';
  }

  function wakeMessage(attempt, max) {
    return 'The server is waking up — retrying (' + attempt + '/' + max + ')...';
  }

  window.rf.fetch = async function(url, options, opts) {
    opts = opts || {};
    var retries = opts.retries != null ? opts.retries : MAX_RETRIES;
    var onRetry = opts.onRetry || null;
    window.rf.loading(true);
    for (var attempt = 0; attempt <= retries; attempt++) {
      try {
        var res = await fetch(url, options);
        var data = await parseBody(res);
        if (WAKE_CODES[res.status] && attempt < retries) {
          window.rf.loading(false);
          if (onRetry) { try { onRetry(wakeMessage(attempt + 1, retries)); } catch (e) {} }
          else window.rf.toast(wakeMessage(attempt + 1, retries), 'info');
          await sleep(WAKE_DELAYS[Math.min(attempt, WAKE_DELAYS.length - 1)]);
          window.rf.loading(true);
          continue;
        }
        window.rf.loading(false);
        if (!res.ok && data && data.error) {
          window.rf.toast(errorText(data, res), 'error');
        }
        return { res: res, data: data, ok: res.ok };
      } catch (err) {
        if (attempt < retries) {
          window.rf.loading(false);
          if (onRetry) { try { onRetry(wakeMessage(attempt + 1, retries)); } catch (e) {} }
          else window.rf.toast(wakeMessage(attempt + 1, retries), 'info');
          await sleep(WAKE_DELAYS[Math.min(attempt, WAKE_DELAYS.length - 1)]);
          window.rf.loading(true);
          continue;
        }
        window.rf.loading(false);
        window.rf.toast('Network error. Please try again.', 'error');
        return { res: null, data: null, ok: false, network: true };
      }
    }
  };

  // Pre-warm the fleet plane: a fire-and-forget cheap GET so the Render
  // instance boots while the user is still typing (auth pages call this on
  // load — it removes the cold-start from the critical submit path).
  window.rf.warm = function() {
    try { fetch('/api/auth/me', { credentials: 'include' }).catch(function () {}); } catch (e) {}
  };
})();

// SubhanaLLAH, WalhamduliLLAH, Walaailaaha-illa-ALLAH.
