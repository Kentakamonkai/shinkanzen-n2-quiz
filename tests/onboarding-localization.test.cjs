"use strict";

const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const { test } = require("node:test");

const root = path.resolve(__dirname, "..");
const source = fs.readFileSync(path.join(root, "onboarding.js"), "utf8");
const locales = ["vi", "zh-CN", "zh-TW", "ko", "es", "it", "ne", "my", "fr", "en", "be"];

function extractDictionary(name) {
  const marker = source.indexOf("const " + name + "=");
  assert.notEqual(marker, -1, "Missing " + name + " dictionary");
  const opening = source.indexOf("{", marker);
  let depth = 0;
  let quote = null;
  let escaped = false;

  for (let i = opening; i < source.length; i++) {
    const char = source[i];
    if (quote) {
      if (escaped) escaped = false;
      else if (char === "\\\\") escaped = true;
      else if (char === quote) quote = null;
      continue;
    }
    if (char === '"' || char === "'" || char === "`") {
      quote = char;
      continue;
    }
    if (char === "{") depth++;
    else if (char === "}") {
      depth--;
      if (depth === 0) {
        return vm.runInNewContext("(" + source.slice(opening, i + 1) + ")");
      }
    }
  }
  throw new Error("Could not extract " + name + " dictionary");
}

const dictionary = extractDictionary("D");
const pageText = extractDictionary("PAGE_TEXT");

for (const [name, entries] of [["onboarding", dictionary], ["page text", pageText]]) {
  test(name + " dictionary contains all 11 supported locales", () => {
    assert.deepEqual(Object.keys(entries).sort(), [...locales].sort());
  });

  test(name + " locales expose identical, non-empty string keys", () => {
    const expected = Object.keys(entries.fr).sort();
    for (const locale of locales) {
      assert.deepEqual(Object.keys(entries[locale]).sort(), expected, locale + " key parity");
      for (const key of expected) {
        assert.equal(typeof entries[locale][key], "string", locale + "." + key + " must be a string");
        assert.ok(entries[locale][key].trim(), locale + "." + key + " must not be empty");
      }
    }
  });
}

test("notification setting is translated exactly once in every locale", () => {
  const occurrences = source.match(/blockNotifications\\s*:/g) || [];
  assert.equal(occurrences.length, locales.length, "Duplicate or misplaced blockNotifications keys");

  for (const locale of locales) {
    assert.equal(typeof dictionary[locale].blockNotifications, "string", locale + " notification label type");
    assert.ok(dictionary[locale].blockNotifications.trim(), locale + " notification label");
  }

  assert.equal(dictionary["zh-CN"].blockNotifications, "屏蔽应用通知");
  assert.equal(dictionary["zh-TW"].blockNotifications, "封鎖應用程式通知");
  assert.equal(dictionary.ne.blockNotifications, "एपका सूचनाहरू रोक्नुहोस्");
  assert.equal(dictionary.fr.blockNotifications, "Bloquer les notifications de l’application");
});

test("Italian onboarding navigation and nickname labels are localized", () => {
  assert.equal(dictionary.it.nickname, "Soprannome");
  assert.equal(dictionary.it.navHome, "Inizio");
});
