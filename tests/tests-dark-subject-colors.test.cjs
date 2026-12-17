const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const css = fs.readFileSync(path.join(__dirname, "..", "styles.css"), "utf8");
const html = fs.readFileSync(path.join(__dirname, "..", "index.html"), "utf8");
const worker = fs.readFileSync(path.join(__dirname, "..", "service-worker.js"), "utf8");
const enhancementCss = fs.readFileSync(path.join(__dirname, "..", "tests-page-enhancements.css"), "utf8");

test("Tests subject cards use distinct dark palettes with readable white labels", () => {
  for (const [subject, accent] of [
    ["n3", "#70d5c0"],
    ["n2", "#8bb8ff"],
    ["vocab", "#e8bd78"],
    ["kanji", "#80c9f3"],
    ["theme", "#c2a4ff"],
  ]) {
    assert.match(css, new RegExp("\\.tests-card--" + subject + "\\{--card-accent:" + accent));
  }
  assert.match(css, /#screen-tests \.tests-card strong\{[^}]*color:#f7f7f2/);
  assert.match(css, /\.dark-mode #screen-tests \.tests-card\{background:linear-gradient\(145deg,var\(--card-deep\),var\(--card-mid\) 78%\)/);
  assert.match(enhancementCss, /\.tests-card-art--kanji/);
});

test("Tests palette stylesheet and PWA cache are refreshed", () => {
  assert.match(html, /styles\.css\?v=20261217-settings-update-i18n1/);
  assert.match(worker, /akamonkai-study-pwa-v95/);
});
