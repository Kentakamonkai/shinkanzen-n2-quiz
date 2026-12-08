const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const source = fs.readFileSync(path.join(__dirname, "..", "study-companion.js"), "utf8");

test("study companion reads the canonical saved app language", () => {
  assert.match(source, /localStorage\.getItem\("shinkanzenN2Language"\)/);
  assert.doesNotMatch(source, /const lang = \(\) => \(\s*\$\("dashboard-language-select"\)/);
});

test("study companion refreshes labels when the settings language changes", () => {
  assert.match(source, /\$\("settings-language-select"\)\?\.addEventListener\("change",refreshLabels\)/);
});
