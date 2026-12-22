const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const css = fs.readFileSync(path.join(__dirname, "..", "styles.css"), "utf8");
const rules = css.slice(css.lastIndexOf("/* Pin question-action glyphs"));

test("question action icons are absolutely centered in their button hit areas", () => {
  assert.match(rules, /\.question-list-add-btn::before[\s\S]*?top:50%\s*!important/);
  assert.match(rules, /left:50%\s*!important/);
  assert.match(rules, /transform:translate\(-50%,-50%\)\s*!important/);
  assert.match(rules, /font-size:16px\s*!important/);
  assert.match(rules, /pointer-events:none/);
});

test("question action icon CSS is cache-busted for the centering fix", () => {
  const html = fs.readFileSync(path.join(__dirname, "..", "index.html"), "utf8");
  const worker = fs.readFileSync(path.join(__dirname, "..", "service-worker.js"), "utf8");
  assert.match(html, /styles\.css\?v=[^"]+/);
  assert.match(worker, /akamonkai-study-pwa-v\d+/);
});


test("question action controls wrap inside their available card width", () => {
  assert.match(rules, /\.question-meta-actions\{[\s\S]*?flex-wrap:wrap!important/);
  assert.match(rules, /\.question-meta-actions \.question-list-add-btn,[\s\S]*?min-width:0!important/);
  assert.match(rules, /overflow-wrap:anywhere!important/);
  assert.match(rules, /@media\(max-width:420px\)/);
});
