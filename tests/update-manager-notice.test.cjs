const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const root = path.join(__dirname, "..");
const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
const worker = fs.readFileSync(path.join(root, "service-worker.js"), "utf8");
const app = fs.readFileSync(path.join(root, "app.js"), "utf8");
const n3 = fs.readFileSync(path.join(root, "n3.js"), "utf8");
const kanji = fs.readFileSync(path.join(root, "kanji-study.js"), "utf8");
const manager = fs.readFileSync(path.join(root, "update-manager.js"), "utf8");

test("update notice is localized and offers an explicit reload choice", () => {
  for (const language of ["fr", "en", "vi", "zh-CN", "zh-TW", "ko", "es", "it", "ne", "my", "be"]) {
    assert.ok(manager.includes((language.includes("-") ? '"' + language + '"' : language) + ":{label:"), "missing localized copy: " + language);
  }
  assert.match(manager, /function ensureIcon\(\)/);
  assert.match(manager, /icon\.id="app-update-indicator"/);
  assert.match(manager, /function openDialog\(\)/);
  assert.match(manager, /function reloadNow\(\)/);
  assert.match(manager, /later\.addEventListener\("click",closeDialog\)/);
  assert.match(manager, /setInterval\(check,CHECK_INTERVAL_MS\)/);
  assert.doesNotMatch(manager, /function reloadIfSafe|function onSafeNavigation/);
});

test("manual settings update remains wired and reports current version", () => {
  assert.match(html, /id="settings-update-btn"/);
  assert.match(manager, /settings-update-btn.*addEventListener\("click",manualUpdate\)/);
  assert.match(manager, /Le site est à jour\./);
  assert.match(manager, /async function manualUpdate\(\)/);
});

test("explicit reload saves and resumes N2, N3 and Kanji sessions", () => {
  assert.match(manager, /window\.dispatchEvent\(new CustomEvent\("app-update-before-reload"\)\)/);
  assert.match(app, /kind:"main"/);
  assert.match(n3, /saveCurrentSession:.*saveSession\(false\)/);
  assert.match(n3, /kind:"n3"/);
  assert.match(kanji, /reviewedKeys:Array\.from\(sessionReviewedKeys\)/);
  assert.match(kanji, /function resumeSession\(id\)/);
  assert.match(kanji, /window\.KanjiStudy=\{resumeSession\}/);
  assert.match(kanji, /kind:"kanji"/);
});

test("update manager and monotonic PWA cache version are referenced by app shell", () => {
  assert.match(html, /update-manager\.js\?v=20261217-settings-update-i18n1/);
  assert.match(html, /styles\.css\?v=20261217-settings-update-i18n1/);
  const cacheVersion = Number(worker.match(/akamonkai-study-pwa-v(\d+)/)?.[1] || 0);
  assert.ok(cacheVersion >= 95, "PWA cache version must be bumped when the app shell changes");
  assert.match(worker, /sessions-folder-play-reference\.svg/);
});
