"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const root = path.join(__dirname, "..");

test("favorites retain source metadata to translate answers in the currently selected language", () => {
  const lists = fs.readFileSync(path.join(root, "question-lists.js"), "utf8");
  const app = fs.readFileSync(path.join(root, "app.js"), "utf8");
  assert.ok(lists.includes("const sourceData = {};"));
  for (const field of ["translations", "promptTranslations", "sentenceTranslations", "explanations", "grammar", "translationIndex"]) {
    assert.ok(lists.includes('"' + field + '"'));
  }
  assert.ok(lists.includes("localizedTranslation(sourceData, sourceData.translationIndex)"));
  assert.ok(lists.includes("questionExplanation(sourceData)"));
  assert.ok(app.includes("function localizedTranslation("));
  assert.ok(app.includes("function questionExplanation("));
});

test("favorites subject filter accessible label follows all 11 interface languages", () => {
  const lists = fs.readFileSync(path.join(root, "question-lists.js"), "utf8");
  const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
  const locales = ["fr", "en", "vi", "zh-CN", "zh-TW", "ko", "es", "it", "ne", "my", "be"];
  for (const locale of locales) {
    assert.ok(lists.includes(locale + ":") || lists.includes('"' + locale + '":'), "missing locale: " + locale);
  }
  assert.ok(lists.includes("subjectLabelCopy"));
  assert.ok(lists.includes("favorites-subject-filter-label"));
  assert.ok(html.includes('id="favorites-subject-filter-label"'));
});
