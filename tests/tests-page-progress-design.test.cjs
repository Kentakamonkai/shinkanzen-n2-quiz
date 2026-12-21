const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const root = path.join(__dirname, "..");
const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
const css = fs.readFileSync(path.join(root, "tests-page-enhancements.css"), "utf8");
const js = fs.readFileSync(path.join(root, "tests-page-enhancements.js"), "utf8");
const worker = fs.readFileSync(path.join(root, "service-worker.js"), "utf8");

test("all five Tests cards include a distinct Japanese background mark and progress meter", () => {
  const cards = [
    ["dashboard-n3-open", "学", "n3"],
    ["dashboard-start", "文", "n2"],
    ["dashboard-vocabulary", "語", "vocab"],
    ["dashboard-kanji", "漢", "kanji"],
    ["dashboard-theme-betsu", "複", "theme"]
  ];
  for (const [id, symbol, bucket] of cards) {
    const start = html.indexOf('id="' + id + '"');
    const end = html.indexOf("</button>", start);
    const markup = html.slice(start, end);
    assert.ok(start >= 0 && end > start, id + " card exists");
    assert.ok(markup.includes('tests-card-art--' + bucket), id + " has its art variant");
    assert.ok(markup.includes(">" + symbol + "</span>"), id + " has its Japanese mark");
    assert.ok(markup.includes('data-tests-progress-value="' + bucket + '"'), id + " has a progress count");
    assert.ok(markup.includes('data-tests-progress-fill="' + bucket + '"'), id + " has a progress bar");
  }
});

test("progress is based on unique answered questions and uses real available-bank totals", () => {
  assert.match(js, /loadSessions\(\)/);
  assert.match(js, /getTestsPageSeenQuestions/);
  assert.match(js, /Object\.keys\(seen\[bucket\]\|\|\{\}\)\.length/);
  assert.match(js, /VOCABULARY_QUIZ_DATA\?\.questions\?\.length/);
  assert.match(js, /N3_QUIZ_DATA\?\.questions\?\.length/);
});

test("subject marks and progress bars use restrained metallic-blue styling with mobile and reduced-motion rules", () => {
  assert.match(css, /--tests-art-opacity/);
  assert.match(css, /@media\(max-width:700px\)/);
  assert.match(css, /prefers-reduced-motion:reduce/);
  assert.match(css, /color-mix\(in srgb,var\(--card-accent\)/);
});

test("new Tests assets are included in the PWA shell and cache is bumped", () => {
  assert.match(worker, /akamonkai-study-pwa-v11[3-9]/);
  assert.match(worker, /\.\/tests-page-enhancements\.css/);
  assert.match(worker, /\.\/tests-page-enhancements\.js/);
});
