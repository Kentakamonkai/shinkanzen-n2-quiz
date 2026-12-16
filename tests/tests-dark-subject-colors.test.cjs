const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const css = fs.readFileSync(path.join(__dirname, "..", "styles.css"), "utf8");
const html = fs.readFileSync(path.join(__dirname, "..", "index.html"), "utf8");
const worker = fs.readFileSync(path.join(__dirname, "..", "service-worker.js"), "utf8");

test("Tests subject cards use distinct dark palettes with readable white labels", () => {
  for (const [subject, deep, mid] of [
    ["n3", "#193d37", "#102b28"],
    ["n2", "#292d50", "#191d38"],
    ["vocab", "#49351f", "#2d2116"],
    ["kanji", "#203e53", "#142b3c"],
    ["theme", "#452b49", "#2b1b30"],
  ]) {
    assert.match(css, new RegExp("\\.tests-card--" + subject + "\\{[^}]*--card-deep:" + deep + ";--card-mid:" + mid));
  }
  assert.match(css, /#screen-tests \.tests-card strong\{[^}]*color:#f7f7f2/);
  assert.match(css, /\.tests-card-art--kanji\{[^}]*text-shadow:0 3px 12px rgba\(0,0,0,\.45\)/);
  assert.match(css, /\.dark-mode #screen-tests \.tests-card\{background:linear-gradient\(145deg,var\(--card-deep\),var\(--card-mid\) 78%\)/);
});

test("Tests palette stylesheet and PWA cache are refreshed", () => {
  assert.match(html, /styles\\.css\\?v=20261216-tests-dark-subject-colors1/);
  assert.match(worker, /akamonkai-study-pwa-v90/);
});
