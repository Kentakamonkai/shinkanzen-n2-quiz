"use strict";

const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const { test } = require("node:test");

const root = path.resolve(__dirname, "..");
const locales = ["vi", "zh-CN", "zh-TW", "ko", "es", "it", "ne", "my", "fr", "en", "be"];
const read = (file) => fs.readFileSync(path.join(root, file), "utf8");

function extractObject(source, marker) {
  const markerIndex = source.indexOf(marker);
  assert.notEqual(markerIndex, -1, "Missing " + marker);
  const start = source.indexOf("{", markerIndex);
  let depth = 0, quote = null, escaped = false;
  for (let index = start; index < source.length; index++) {
    const char = source[index];
    if (quote) {
      if (escaped) escaped = false;
      else if (char === "\\") escaped = true;
      else if (char === quote) quote = null;
      continue;
    }
    if (char === '"' || char === "'" || char === "\`") quote = char;
    else if (char === "{") depth++;
    else if (char === "}" && --depth === 0) {
      return vm.runInNewContext("(" + source.slice(start, index + 1) + ")");
    }
  }
  throw new Error("Could not extract " + marker);
}

function assertLocales(dictionary, label, requiredKeys) {
  assert.deepEqual(Object.keys(dictionary).sort(), [...locales].sort(), label + " locale coverage");
  const expected = Object.keys(dictionary.fr).sort();
  for (const locale of locales) {
    assert.deepEqual(Object.keys(dictionary[locale]).sort(), expected, label + " / " + locale + " key parity");
    for (const key of requiredKeys) {
      assert.equal(typeof dictionary[locale][key], "string", label + " / " + locale + " / " + key);
      assert.ok(dictionary[locale][key].trim(), label + " / " + locale + " / " + key + " must not be empty");
    }
  }
}

const themeSource = read("theme-betsu.js");
const randomSource = read("random-all-quiz.js");
const dictionarySource = read("contextual-dictionary.js");
const themeCopy = extractObject(themeSource, "const LANG={");
const randomCopy = extractObject(randomSource, "const copy = {");
const dictionaryLabels = extractObject(dictionarySource, "const languageLabels = {");

test("theme practice navigation is fully translated across all 11 locales", () => {
  assertLocales(themeCopy, "Theme practice", ["pageTitle", "chooseCategory", "vocabCategory", "grammarCategory", "kanjiCategory", "allChapters", "chapter"]);
  assert.match(themeSource, /L\(\)\.pageTitle/);
  assert.match(themeSource, /L\(\)\.chooseCategory/);
  assert.match(themeSource, /第1～5課/);
  assert.match(themeSource, /L\(\)\.chapter/);
  assert.doesNotMatch(themeSource, /vocab,"言葉"|grammar,"文法"|kanji,"漢字"|カテゴリーを選択してください/);
});

test("random quiz error messages are localized and include the available question count", () => {
  assertLocales(randomCopy, "Random quiz", ["notEnough", "unavailable"]);
  assert.match(randomSource, /tr\(\)\.notEnough\.replace\("\{n\}",String\(all\.length\)\)/);
  assert.match(randomSource, /alert\(tr\(\)\.unavailable\)/);
  assert.doesNotMatch(randomSource, /alert\("現在利用できる問題は|alert\("クイズを開始できませんでした/);
});

test("contextual dictionary dialog initializes its accessible labels in the selected language", () => {
  assertLocales(dictionaryLabels, "Contextual dictionary", ["definition", "fallback", "close", "title"]);
  assert.match(dictionarySource, /const initialLabels = languageLabels\[currentLanguage\(\)\] \|\| languageLabels\.en/);
  assert.match(dictionarySource, /setAttribute\("aria-label", initialLabels\.close\)/);
  assert.match(dictionarySource, /textContent = initialLabels\.title/);
  assert.doesNotMatch(dictionarySource, /aria-label="Close"|>Contextual dictionary</);
});

test("localized module assets use fresh cache versions", () => {
  const html = read("index.html");
  assert.ok(html.includes("theme-betsu.js?v=20261212-subject-parent-navigation1"));
  assert.ok(html.includes("vocabulary-bridge.js?v=20261212-subject-parent-navigation1"));
  assert.ok(html.includes("kanji-study.js?v=20261212-subject-parent-navigation1"));
  assert.ok(html.includes("random-all-quiz.js?v=20261212-random-restart-reading1"));
  assert.ok(html.includes("contextual-dictionary.js?v=20261207-dictionary-expansion1"));
});
