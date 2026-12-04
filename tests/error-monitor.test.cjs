const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

test("client error monitor stores sanitized metadata, not raw error content", () => {
  const source = fs.readFileSync(path.join(__dirname, "..", "error-monitor.js"), "utf8");
  const values = new Map();
  const listeners = new Map();
  const screen = { id: "screen-dashboard" };
  const document = {
    readyState: "loading",
    querySelector(selector) {
      if (selector === ".screen.active") return screen;
      if (selector === 'meta[name="app-version"]') return { content: "test-build" };
      return null;
    },
    addEventListener() {}
  };
  const window = {
    addEventListener(name, callback) { listeners.set(name, callback); },
    fetch: undefined,
    collectiveSync: null
  };
  const navigator = {
    onLine: false,
    userAgent: "Mozilla/5.0 (Linux; Android 15) Chrome/158.0.0.0 Mobile"
  };
  const localStorage = {
    getItem(key) { return values.has(key) ? values.get(key) : null; },
    setItem(key, value) { values.set(key, value); }
  };
  vm.runInNewContext(source, {
    window, document, navigator, localStorage,
    location: { href: "https://example.test/app/", pathname: "/app/", origin: "https://example.test" },
    URL, Set, Date, Math, Number, String, JSON, Promise
  });

  window.errorMonitor.capture("javascript_error", "TypeError", {
    resource: "https://example.test/app.js?token=private-value"
  });
  const queue = JSON.parse(values.get("shinkanzen-client-errors-v1"));
  assert.equal(queue.length, 1);
  assert.equal(queue[0].event_type, "javascript_error");
  assert.equal(queue[0].page, "screen-dashboard");
  assert.equal(queue[0].resource, "app.js");
  assert.equal(queue[0].browser, "Chrome 158");
  assert.equal(queue[0].device, "mobile");
  assert.equal(queue[0].app_version, "test-build");
  assert.equal(queue[0].fingerprint.length, 8);
  assert.equal("stack" in queue[0], false);
  assert.equal("message" in queue[0], false);
  assert.equal(JSON.stringify(queue).includes("private-value"), false);

  window.errorMonitor.capture("supabase_sync_error", "HTTP500", {
    resource: "https://project.supabase.co/rest/v1/player_profiles/9d2e6b4f?select=nickname"
  });
  const afterSupabase = JSON.parse(values.get("shinkanzen-client-errors-v1"));
  assert.equal(afterSupabase[1].resource, "supabase-rest");
  assert.equal(JSON.stringify(afterSupabase).includes("9d2e6b4f"), false);
  assert.equal(JSON.stringify(afterSupabase).includes("nickname"), false);

  window.errorMonitor.capture("javascript_error", "User phone 090-1234-5678");
  const sanitizedName = JSON.parse(values.get("shinkanzen-client-errors-v1"))[2].error_name;
  assert.equal(sanitizedName, "Error");
});

test("client error monitor rejects unknown event types", () => {
  const source = fs.readFileSync(path.join(__dirname, "..", "error-monitor.js"), "utf8");
  const values = new Map();
  const window = { addEventListener() {}, fetch: undefined };
  const document = { readyState: "loading", querySelector() { return null; }, addEventListener() {} };
  const navigator = { onLine: false, userAgent: "test" };
  const localStorage = { getItem() { return null; }, setItem(key, value) { values.set(key, value); } };
  vm.runInNewContext(source, {
    window, document, navigator, localStorage,
    location: { href: "https://example.test/", pathname: "/", origin: "https://example.test" },
    URL, Set, Date, Math, Number, String, JSON, Promise
  });
  window.errorMonitor.capture("raw_user_content", "Error");
  assert.equal(values.has("shinkanzen-client-errors-v1"), false);
});
