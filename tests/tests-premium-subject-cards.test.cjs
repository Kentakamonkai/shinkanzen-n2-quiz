const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const root = path.join(__dirname, "..");
const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
const css = fs.readFileSync(path.join(root, "styles.css"), "utf8");
const worker = fs.readFileSync(path.join(root, "service-worker.js"), "utf8");

const sectionStart = html.indexOf('<section class="revision-section tests-subject-section"');
const sectionEnd = html.indexOf("</section>", sectionStart);
const section = html.slice(sectionStart, sectionEnd);

test("Tests subject cards use their subject names instead of leaf illustrations", () => {
  for (const subject of ["文法N3", "文法N2", "語彙", "漢字", "テーマ別"]) {
    assert.match(section, new RegExp('<strong class="tests-card-title">' + subject + "</strong>"));
  }
  assert.doesNotMatch(section, /tests-card-art|tests-card-decoration|<svg/);
});

test("Tests subject cards use the premium metallic typographic treatment", () => {
  const rules = css.slice(css.lastIndexOf("/* Premium typographic subject cards"));
  assert.match(rules, /linear-gradient\(138deg,#1b2b40/);
  assert.match(rules, /\.tests-card-title:after/);
  assert.match(rules, /text-align:center/);
  assert.match(rules, /:focus-visible/);
  assert.match(rules, /prefers-reduced-motion/);
});

test("PWA cache is bumped for the Tests card redesign", () => {
  assert.equal(Number(worker.match(/akamonkai-study-pwa-v([0-9]+)/)?.[1]), 90);
});

test("HTML asset versions match the new Tests card release", () => {
  assert.match(html, /app-version" content="20261216-question-action-icons-centered1"/);
  assert.match(html, /styles\.css\?v=20261216-question-action-icons-centered1/);
  assert.match(html, /app\.js\?v=20261216-question-action-icons-centered1/);
});
