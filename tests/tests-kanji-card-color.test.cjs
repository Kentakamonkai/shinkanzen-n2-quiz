const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const root = path.join(__dirname, "..");
const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
const css = fs.readFileSync(path.join(root, "styles.css"), "utf8");

test("Tests subject cards share the same premium surface, including Kanji", () => {
  const ids = [
    "dashboard-n3-open",
    "dashboard-start",
    "dashboard-vocabulary",
    "dashboard-kanji",
    "dashboard-theme-betsu"
  ];

  for (const id of ids) {
    const match = html.match(new RegExp('<button\\b(?=[^>]*\\bid="' + id + '")[^>]*>'));
    assert.ok(match, id + " subject card must exist");
    assert.match(match[0], /\\btests-card\\b/, id + " must use the shared Tests card styles");
  }

  const kanji = html.match(/<button\\b(?=[^>]*\\bid="dashboard-kanji")[^>]*>/)?.[0] || "";
  assert.doesNotMatch(kanji, /\\brevision-kanji\\b/, "legacy revision-kanji class must not override the Tests card surface");

  assert.match(css, /#screen-tests \\.tests-card\\s*\\{[\\s\\S]*?background:[\\s\\S]*?linear-gradient\\(138deg,#1b2b40 0%,#111d2d 52%,#0b1320 100%\\)/,
    "all Tests cards must inherit the shared premium navy background");
});
