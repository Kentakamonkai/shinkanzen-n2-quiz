const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const html = fs.readFileSync(path.join(__dirname, "..", "index.html"), "utf8");
const updateManager = fs.readFileSync(path.join(__dirname, "..", "update-manager.js"), "utf8");

test("settings update card labels are localized in every supported language", () => {
  for (const language of ["fr", "en", "vi", "zh-CN", "zh-TW", "ko", "es", "it", "ne", "my", "be"]) {
    const escaped = language.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    assert.match(updateManager, new RegExp("(?:^|\\n)\\s*" + escaped + ": \\{title:"));
  }
  assert.match(html, /id="settings-update-title"/);
  assert.match(html, /id="settings-update-description"/);
  assert.match(updateManager, /settings-update-title/);
  assert.match(updateManager, /settings-update-description/);
  assert.match(updateManager, /documentElement,\\{attributes:true,attributeFilter:\\[["']lang["']\\]\\}/);
});
