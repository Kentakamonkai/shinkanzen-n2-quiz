"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const root = path.join(__dirname, "..");

test("favorites retain source metadata to translate answers in the currently selected language", () => {
  const lists = fs.readFileSync(path.join(root, "question-lists.js"), "utf8");
  const app = fs.readFileSync(path.join(root, "app.js"), "utf8");
  assert.match(lists, /const sourceData = \{\};/);
  for (const field of ["translations", "promptTranslations", "sentenceTranslations", "explanations", "grammar", "translationIndex"]) {
    assert.match(lists, new RegExp('"' + field + '"'));
  }
  assert.match(lists, /window\.localizedTranslation\(sourceData, sourceData\.translationIndex\)/);
  assert.match(lists, /window\.questionExplanation\(sourceData\)/);
  assert.match(app, /function localizedTranslation\(/);
  assert.match(app, /function questionExplanation\(/);
});

test("favorites subject filter accessible label follows all 11 interface languages", () => {
  const lists = fs.readFileSync(path.join(root, "question-lists.js"), "utf8");
  const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
  const locales = ["fr", "en", "vi", "zh-CN", "zh-TW", "ko", "es", "it", "ne", "my", "be"];
  for (const locale of locales) assert.match(lists, new RegExp("(?:^|[,\\{])\\s*[\\\"]?" + locale.replace(/[.*+?^${}()|[\\]\\]/g, "\\\\for (const locale of locales) assert.ok(lists.includes(locale + ":"), "missing locale: " + locale);") + "[\\\"]?\\s*:"), "missing locale: " + locale);
  assert.match(lists, /subjectLabelCopy/);
  assert.match(lists, /favorites-subject-filter-label/);
  assert.match(html, /id="favorites-subject-filter-label"/);
});
