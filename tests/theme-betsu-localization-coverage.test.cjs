"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const ROOT = path.resolve(__dirname, "..");
const LOCALES = ["vi", "zh-CN", "zh-TW", "ko", "es", "it", "ne", "my", "en", "be"];

function loadThemeBetsuData() {
  const window = {};
  const context = { window };
  context.globalThis = window;
  for (const file of ["theme-betsu-data.js", "theme-betsu-chapters-6-7.js"]) {
    vm.runInNewContext(fs.readFileSync(path.join(ROOT, file), "utf8"), context, {
      filename: file,
      timeout: 10000
    });
  }
  return window.THEME_BETSU_DATA;
}

test("テーマ別 has localized feedback for every vocabulary and grammar question in all eleven locales", () => {
  const data = loadThemeBetsuData();
  const keys = [];

  data.vocabulary.forEach((row, index) => {
    keys.push("vocabulary-" + row[0] + "-" + (index + 1));
  });

  data.grammar.forEach((row, index) => {
    row[4].forEach((_, exampleIndex) => {
      keys.push("grammar-" + row[0] + "-" + (index + 1) + "-example-" + (exampleIndex + 1));
    });
  });

  assert.equal(data.vocabulary.length, 179);
  assert.equal(data.grammar.length, 31);
  assert.equal(keys.length, 252);
  assert.equal(new Set(keys).size, keys.length);

  for (const key of keys) {
    const entry = data.localizedMeanings[key];
    assert.ok(entry, "missing localized feedback entry: " + key);
    assert.equal(entry.status, "needs_review", "new translations must not be auto-promoted: " + key);
    for (const locale of LOCALES) {
      assert.equal(typeof entry.translations?.[locale], "string", "missing " + locale + " translation for " + key);
      assert.ok(entry.translations[locale].trim(), "empty " + locale + " translation for " + key);
    }
  }

  for (const [index, row] of data.vocabulary.entries()) {
    assert.equal(typeof row[3], "string", "missing French vocabulary meaning at row " + (index + 1));
    assert.ok(row[3].trim(), "empty French vocabulary meaning at row " + (index + 1));
  }

  data.grammar.forEach((row, index) => {
    row[4].forEach((_, exampleIndex) => {
      const key = "grammar-" + row[0] + "-" + (index + 1) + "-example-" + (exampleIndex + 1);
      const french = data.localizedMeanings[key]?.translations?.fr;
      assert.equal(typeof french, "string", "missing French grammar gloss for " + key);
      assert.ok(french.trim(), "empty French grammar gloss for " + key);
    });
  });
});

test("chapter 6–7 translations record Japanese source fields rather than French-derived provenance", () => {
  const data = loadThemeBetsuData();
  const newEntries = Object.entries(data.localizedMeanings).filter(([, entry]) =>
    entry.sourceField === "ja.term + ja.usageSentence" ||
    entry.sourceField === "ja.grammarPattern + ja.examples"
  );
  assert.equal(newEntries.length, 100);
  assert.ok(newEntries.every(([, entry]) => entry.status === "needs_review"));
});

test("canonical テーマ別 bank preserves all eleven locales across chapters 1–7", () => {
  const canonical = JSON.parse(fs.readFileSync(path.join(ROOT, "data/kotoba-theme-betsu.v1.json"), "utf8"));
  assert.equal(canonical.length, 381);
  assert.equal(canonical.filter(row => row.category === "vocabulary").length, 179);
  assert.equal(canonical.filter(row => row.category === "grammar").length, 73);
  assert.equal(canonical.filter(row => row.category === "kanji").length, 129);
  const locales = ["fr", ...LOCALES];
  for (const row of canonical.filter(item => item.category !== "kanji")) {
    for (const locale of locales) {
      const translation = row.translations?.[locale];
      assert.equal(typeof translation?.definition, "string", "missing " + locale + " canonical definition for " + row.provenance.sourceId);
      assert.ok(translation.definition.trim(), "empty " + locale + " canonical definition for " + row.provenance.sourceId);
      assert.equal(translation.status, "needs_review", "imported translation must not be auto-verified: " + row.provenance.sourceId);
    }
  }
});
