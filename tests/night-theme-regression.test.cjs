const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const root = path.join(__dirname, "..");
test("night palette overrides shared surfaces and controls", () => {
  const css = fs.readFileSync(path.join(root, "styles.css"), "utf8");
  assert.match(css, /body\[data-theme="night"\]\s*\{[^}]*color-scheme:\s*dark/s);
  for (const selector of [".question-card", ".option-btn", ".settings-card", ".kanji-panel", "textarea", "input::placeholder"]) {
    assert.ok(css.includes(selector), "night theme should style " + selector);
  }
  assert.match(css, /body\[data-theme="night"\] \.option-btn\.correct/);
  assert.match(css, /body\[data-theme="night"\] \.option-btn\.incorrect/);
});
test("index has no literal escaped newline between script tags", () => {
  const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
  assert.doesNotMatch(html, /\\n/);
  assert.match(html, /question-lists\.js[^\n]*<\/script>\s*\n\s*<script src="course-structure\.js/);
});
