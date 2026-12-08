const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const manager = fs.readFileSync(path.join(__dirname, "..", "update-manager.js"), "utf8");
const html = fs.readFileSync(path.join(__dirname, "..", "index.html"), "utf8");
const worker = fs.readFileSync(path.join(__dirname, "..", "service-worker.js"), "utf8");

test("update notice can be dismissed without clearing the pending update", () => {
  assert.match(manager, /let noticeDismissed = false/);
  assert.match(manager, /if \(notice \|\| noticeDismissed \|\| !document\.body\) return/);
  assert.match(manager, /notice\.addEventListener\("click", dismissNotice\)/);
  assert.match(manager, /notice\.remove\(\);\s*notice = null;\s*noticeDismissed = true/);
  assert.match(manager, /event\.key === "Enter" \|\| event\.key === " "/);
  assert.match(manager, /updatePending = true/);
  assert.match(manager, /function onSafeNavigation\(\)[\s\S]*if \(updatePending\) reloadIfSafe\(\)/);
});

test("dismissible update notice ships with refreshed assets and cache", () => {
  assert.match(html, /update-manager\.js\?v=20261208-dismissible-notice1/);
  assert.match(worker, /akamonkai-study-pwa-v34/);
});
