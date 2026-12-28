"use strict";

const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const { test } = require("node:test");

const source = fs.readFileSync(path.join(__dirname, "..", "avatar-page-guidance.js"), "utf8");
const locales = ["fr", "en", "vi", "zh-CN", "zh-TW", "ko", "es", "it", "ne", "my", "be"];

function extractObject(marker) {
  const markerIndex = source.indexOf(marker);
  assert.notEqual(markerIndex, -1, "Missing " + marker);
  const start = source.indexOf("{", markerIndex);
  let depth = 0;
  let quote = null;
  let escaped = false;
  for (let index = start; index < source.length; index++) {
    const char = source[index];
    if (quote) {
      if (escaped) escaped = false;
      else if (char === "\\\\") escaped = true;
      else if (char === quote) quote = null;
      continue;
    }
    if (char === '"' || char === "'" || char === "`") quote = char;
    else if (char === "{") depth++;
    else if (char === "}" && --depth === 0) {
      return vm.runInNewContext("(" + source.slice(start, index + 1) + ")");
    }
  }
  throw new Error("Could not extract " + marker);
}

const translations = extractObject("const translations =");

test("avatar page guidance covers all 11 locales with identical non-empty keys", () => {
  assert.deepEqual(Object.keys(translations).sort(), [...locales].sort());
  const expected = Object.keys(translations.fr).sort();
  for (const locale of locales) {
    assert.deepEqual(Object.keys(translations[locale]).sort(), expected, locale + " key parity");
    for (const [key, value] of Object.entries(translations[locale])) {
      assert.equal(typeof value, "string", locale + " / " + key + " must be text");
      assert.ok(value.trim(), locale + " / " + key + " must not be empty");
    }
  }
});

test("non-Japanese avatar guidance does not contain untranslated Japanese kana", () => {
  const japaneseKana = /[\\u3040-\\u30ff]/;
  for (const locale of locales) {
    for (const [key, value] of Object.entries(translations[locale])) {
      assert.equal(japaneseKana.test(value), false, locale + " / " + key + " contains Japanese kana");
    }
  }
});

test("Traditional Chinese dashboard guidance is translated", () => {
  assert.equal(
    translations["zh-TW"].dashboard,
    "想複習課程內容，還是挑戰為你量身打造的模擬考試？"
  );
});
