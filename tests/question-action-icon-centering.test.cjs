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
  assert.match(html, /styles\\.css\\?v=20261216-question-action-icons-centered1/);
  assert.match(html, /app-version" content="20261216-question-action-icons-centered1"/);
  assert.match(worker, /akamonkai-study-pwa-v89/);
});
