(() => {
  "use strict";

  const QUEUE_KEY = "shinkanzen-client-errors-v1";
  const MAX_QUEUE = 30;
  const DEDUPE_MS = 60_000;
  const ALLOWED_TYPES = new Set([
    "javascript_error", "unhandled_rejection", "resource_load_failure",
    "http_failure", "supabase_sync_error", "player_profile_error",
    "pwa_update_error", "service_worker_error"
  ]);
  let flushing = false;
  let memoryQueue = [];

  function readQueue() {
    try {
      const parsed = JSON.parse(localStorage.getItem(QUEUE_KEY) || "[]");
      return Array.isArray(parsed) ? parsed.slice(-MAX_QUEUE) : [];
    } catch (_) {
      return memoryQueue.slice(-MAX_QUEUE);
    }
  }

  function writeQueue(items) {
    memoryQueue = items.slice(-MAX_QUEUE);
    try { localStorage.setItem(QUEUE_KEY, JSON.stringify(memoryQueue)); } catch (_) {}
  }

  function activePage() {
    const screen = document.querySelector(".screen.active");
    if (screen && screen.id) return screen.id.slice(0, 80);
    return (location.pathname || "/").replace(/[^a-zA-Z0-9/_-]/g, "").slice(0, 80) || "/";
  }

  function resourceLabel(value) {
    if (!value) return "";
    const raw = String(value);
    if (/^[a-zA-Z0-9._-]{1,80}$/.test(raw) && !raw.includes("/")) return raw;
    try {
      const url = new URL(raw, location.href);
      if (/\.supabase\.co$/i.test(url.hostname)) {
        if (url.pathname.startsWith("/rest/v1/rpc/")) return "supabase-rpc";
        if (url.pathname.startsWith("/rest/v1/")) return "supabase-rest";
        if (url.pathname.startsWith("/auth/v1/")) return "supabase-auth";
        if (url.pathname.startsWith("/functions/v1/")) return "supabase-function";
        return "supabase-api";
      }
      if (url.origin === location.origin) {
        const parts = url.pathname.split("/").filter(Boolean);
        const name = parts[parts.length - 1] || "";
        return /\.(js|css|html|json|svg|webmanifest)$/i.test(name)
          ? name.replace(/[^a-zA-Z0-9._-]/g, "").slice(0, 120)
          : "app-request";
      }
      return "external-resource";
    } catch (_) { return ""; }
  }

  function browserInfo() {
    const ua = navigator.userAgent || "";
    const match = ua.match(/(Edg|SamsungBrowser|Firefox|Chrome|Version)\/(\d+)/);
    const name = match ? ({Edg:"Edge",SamsungBrowser:"Samsung Internet",Firefox:"Firefox",Chrome:"Chrome",Version:"Safari"}[match[1]] || "Other") : "Other";
    return (name + (match ? " " + match[2] : "")).slice(0, 50);
  }

  function deviceInfo() {
    const ua = navigator.userAgent || "";
    if (/iPad|Tablet|PlayBook|Silk/i.test(ua)) return "tablet";
    if (/Android|iPhone|iPod|Mobile/i.test(ua)) return "mobile";
    return "desktop";
  }

  function hash(value) {
    let result = 2166136261;
    for (let i = 0; i < value.length; i++) {
      result ^= value.charCodeAt(i);
      result = Math.imul(result, 16777619);
    }
    return (result >>> 0).toString(16).padStart(8, "0");
  }

  function capture(type, errorName, details) {
    if (!ALLOWED_TYPES.has(type)) return;
    const info = details || {};
    const candidateName = String(errorName || "Error");
    const name = /^[A-Za-z][A-Za-z0-9]{0,39}$/.test(candidateName) ? candidateName : "Error";
    const page = activePage();
    const resource = resourceLabel(info.resource || "");
    const status = Number.isInteger(Number(info.status)) && Number(info.status) >= 100 && Number(info.status) <= 599 ? Number(info.status) : null;
    const browser = browserInfo();
    const device = deviceInfo();
    const appVersion = document.querySelector('meta[name="app-version"]')?.content || "unknown";
    const fingerprint = hash([type, name, page, resource, status || "", browser, device, appVersion].join("|"));
    const now = Date.now();
    const queue = readQueue();
    const previous = queue.find(item => item.fingerprint === fingerprint && now - item.clientTime < DEDUPE_MS);
    if (previous) return;
    queue.push({
      event_type: type,
      error_name: name,
      page,
      resource,
      http_status: status,
      browser,
      device,
      app_version: appVersion,
      fingerprint,
      clientTime: now
    });
    writeQueue(queue);
    void flush();
  }

  async function flush() {
    if (flushing || !navigator.onLine) return;
    const api = window.collectiveSync;
    if (!api || typeof api.reportClientError !== "function") return;
    flushing = true;
    try {
      let queue = readQueue();
      while (queue.length) {
        const item = queue[0];
        const payload = Object.assign({}, item);
        delete payload.clientTime;
        let saved = false;
        try { saved = await api.reportClientError(payload); } catch (_) {}
        if (!saved) break;
        queue = queue.slice(1);
        writeQueue(queue);
      }
    } finally {
      flushing = false;
    }
  }

  window.errorMonitor = { capture, flush };
  window.addEventListener("error", event => {
    const target = event.target;
    if (target && target !== window && (target.tagName === "SCRIPT" || target.tagName === "LINK")) {
      capture("resource_load_failure", target.tagName === "SCRIPT" ? "ScriptLoadError" : "StylesheetLoadError", { resource: target.src || target.href });
      return;
    }
    capture("javascript_error", event.error?.name || "Error", { resource: event.filename || "" });
  }, true);
  window.addEventListener("unhandledrejection", event => {
    capture("unhandled_rejection", event.reason?.name || "UnhandledRejection");
  });
  window.addEventListener("online", flush);
  window.addEventListener("focus", flush);
  window.addEventListener("pageshow", flush);
  window.addEventListener("collective-sync-ready", flush);

  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.addEventListener("message", event => {
      if (event.data?.type === "akamonkai-sw-error") {
        capture("service_worker_error", event.data.errorName || "ServiceWorkerError", { resource: event.data.resource || "" });
      }
    });
  }

  if (typeof window.fetch === "function") {
    const originalFetch = window.fetch.bind(window);
    window.fetch = function(input, init) {
      let url;
      let method = String(init?.method || input?.method || "GET").toUpperCase();
      try { url = new URL(typeof input === "string" ? input : input.url, location.href); } catch (_) { return originalFetch(input, init); }
      const sameOrigin = url.origin === location.origin;
      const supabaseRequest = /\.supabase\.co$/i.test(url.hostname);
      const monitored = sameOrigin || supabaseRequest;
      const resource = url.pathname;
      const type = supabaseRequest ? "supabase_sync_error" : "http_failure";
      return originalFetch(input, init).then(response => {
        if (monitored && !response.ok && response.status >= 400) {
          capture(type, "HTTP" + response.status, { resource, status: response.status });
        }
        return response;
      }, error => {
        if (monitored && navigator.onLine) capture(type, error?.name || "NetworkError", { resource });
        throw error;
      });
    };
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", flush, { once: true });
  } else {
    void flush();
  }
})();
