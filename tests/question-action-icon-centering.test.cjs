const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const root = path.join(__dirname, "..");
const css = fs.readFileSync(path.join(root, "styles.css"), "utf8");

test("question report icon is centered by the button's grid layout", () => {
  assert.match(css, /\.question-meta-actions \.question-report-btn\{[\s\S]*?place-items:center!important/);
  assert.match(css, /\.question-meta-actions \.question-report-btn::before\{[\s\S]*?display:grid!important/);
  assert.match(css, /\.question-meta-actions \.question-report-btn::before\{[\s\S]*?width:100%!important/);
  assert.match(css, /\.question-meta-actions \.question-report-btn::before\{[\s\S]*?height:100%!important/);
  assert.match(css, /\.question-meta-actions \.question-report-btn::before\{[\s\S]*?place-items:center!important/);
});

test("question action icon CSS is cache-busted for the current release", () => {
  const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
  const worker = fs.readFileSync(path.join(root, "service-worker.js"), "utf8");
  const version = html.match(/<meta name="app-version" content="([^"]+)"/)?.[1];
  assert.ok(version);
  assert.match(html, new RegExp("app\\.js\\?v=" + version));
  assert.match(html, new RegExp("styles\\.css\\?v=" + version));
  assert.match(worker, /akamonkai-study-pwa-v\\d+/);
});

test("question report controls remain compact and adapt on narrow screens", () => {
  assert.match(css, /\.question-meta-actions\{[\s\S]*?flex-wrap:nowrap!important/);
  assert.match(css, /\.question-meta-actions \.question-report-btn\{[\s\S]*?min-width:36px!important/);
  assert.match(css, /overflow-wrap:anywhere!important/);
  assert.match(css, /@media\(max-width:520px\)[\s\S]*?\.n3-question-meta,\.theme-question-meta\{[\s\S]*?flex-wrap:wrap!important/);
});
