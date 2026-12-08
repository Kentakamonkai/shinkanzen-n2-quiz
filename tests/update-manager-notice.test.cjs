const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const root = path.join(__dirname, "..");
const manager = fs.readFileSync(path.join(root, "update-manager.js"), "utf8");
const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
const worker = fs.readFileSync(path.join(root, "service-worker.js"), "utf8");
const app = fs.readFileSync(path.join(root, "app.js"), "utf8");
const n3 = fs.readFileSync(path.join(root, "n3.js"), "utf8");
const kanji = fs.readFileSync(path.join(root, "kanji-study.js"), "utf8");

test("update notice is localized, discreet, and offers an explicit reload choice", () => {
  for (const language of ["fr", "en", "vi", "zh-CN", "zh-TW", "ko", "es", "it", "ne", "my", "be"]) {
    assert.ok(manager.includes((language.includes("-") ? '"' + language + '"' : language) + ":{label:"), "missing localized copy: " + language);
  }
  assert.match(manager, /function ensureIcon\(\)/);
  assert.match(manager, /icon\.id="app-update-indicator"/);
  assert.match(manager, /function openDialog\(\)/);
  assert.match(manager, /function reloadNow\(\)/);
  assert.match(manager, /now\.textContent=t\.now/);
  assert.match(manager, /later\.textContent=t\.later/);
  assert.match(manager, /later\.addEventListener\("click",closeDialog\)/);
  assert.match(manager, /setInterval\(check,CHECK_INTERVAL_MS\)/);
  assert.doesNotMatch(manager, /function reloadIfSafe|function onSafeNavigation/);
});

test("only an explicit reload request reloads the page and emits the session-save event", () => {
  assert.match(manager, /window\.dispatchEvent\(new CustomEvent\("app-update-before-reload"\)\)/);
  assert.match(manager, /function reloadNow\(\)[\s\S]*location\.reload\(\)/);
  assert.match(app, /saveSession\(\);[\s\S]*kind:"main"/);
  assert.match(n3, /saveCurrentSession:.*saveSession\(false\)/);
  assert.match(kanji, /reviewedKeys:Array\.from\(sessionReviewedKeys\)/);
  assert.match(kanji, /function resumeSession\(id\)/);
});

test("new update manager and PWA cache version are referenced by the app shell", () => {
  assert.match(html, /update-manager\.js\?v=20261208-update-01/);
  assert.match(html, /app-version" content="20261208-update-01"/);
  assert.match(worker, /akamonkai-study-pwa-v33/);
});
