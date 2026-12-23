"use strict";

const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const { test } = require("node:test");

const root = path.resolve(__dirname, "..");
const appSource = fs.readFileSync(path.join(root, "app.js"), "utf8");
const onboardingSource = fs.readFileSync(path.join(root, "onboarding.js"), "utf8");
const randomAllSource = fs.readFileSync(path.join(root, "random-all-quiz.js"), "utf8");
const updateSource = fs.readFileSync(path.join(root, "update-manager.js"), "utf8");
const locales = ["vi", "zh-CN", "zh-TW", "ko", "es", "it", "ne", "my", "fr", "en", "be"];

function extractObject(source, marker) {
  const at = source.indexOf(marker);
  assert.notEqual(at, -1, "Missing object: " + marker);
  const opening = source.indexOf("{", at + marker.length);
  let depth = 0;
  let quote = null;
  let escaped = false;
  for (let i = opening; i < source.length; i++) {
    const ch = source[i];
    if (quote) {
      if (escaped) escaped = false;
      else if (ch === "\\") escaped = true;
      else if (ch === quote) quote = null;
      continue;
    }
    if (ch === '"' || ch === "'" || ch === "`") {
      quote = ch;
      continue;
    }
    if (ch === "{") depth++;
    else if (ch === "}" && --depth === 0) {
      return vm.runInNewContext("(" + source.slice(opening, i + 1) + ")");
    }
  }
  throw new Error("Could not extract object: " + marker);
}

function extractFunction(source, name) {
  const start = source.indexOf("function " + name + "(");
  assert.notEqual(start, -1, "Missing function " + name);
  const opening = source.indexOf("{", start);
  let depth = 0;
  let quote = null;
  let escaped = false;
  for (let i = opening; i < source.length; i++) {
    const ch = source[i];
    if (quote) {
      if (escaped) escaped = false;
      else if (ch === "\\") escaped = true;
      else if (ch === quote) quote = null;
      continue;
    }
    if (ch === '"' || ch === "'" || ch === "`") {
      quote = ch;
      continue;
    }
    if (ch === "{") depth++;
    else if (ch === "}" && --depth === 0) return source.slice(start, i + 1);
  }
  throw new Error("Could not extract function: " + name);
}

const ui = extractObject(appSource, "const UI=");
ui.en = extractObject(appSource, "UI.en=");
ui.be = extractObject(appSource, "UI.be=");
const pageText = extractObject(onboardingSource, "const PAGE_TEXT=");
const onboarding = extractObject(onboardingSource, "const D=");
const randomAllCopy = extractObject(randomAllSource, "const copy =");
const updateCopy = extractObject(updateSource, "const COPY=");
const manualUpdateCopy = extractObject(updateSource, "const manualMessages =");

test("main UI dictionary contains exactly the 11 supported locales", () => {
  assert.deepEqual(Object.keys(ui).sort(), [...locales].sort());
});

test("main UI dictionaries have identical, non-empty keys in every locale", () => {
  const expected = Object.keys(ui.fr).sort();
  assert.ok(expected.length > 0, "French UI dictionary must not be empty");
  for (const locale of locales) {
    for (const key of expected) {\n      assert.ok(Object.hasOwn(ui[locale], key), locale + " missing UI key " + key);\n    }
    for (const key of expected) {
      assert.equal(typeof ui[locale][key], "string", locale + "." + key + " type");
      assert.ok(ui[locale][key].trim(), locale + "." + key + " must not be empty");
    }
  }
});

test("the main t() resolver returns the selected locale for every defined UI key", () => {
  const context = vm.createContext({ UI: ui, state: { lang: "fr" }, console: { warn() {} } });
  vm.runInContext(extractFunction(appSource, "t"), context);
  for (const locale of locales) {
    context.state.lang = locale;
    for (const key of Object.keys(ui.fr)) {
      assert.equal(context.t(key), ui[locale][key], locale + "." + key + " must resolve in its own locale");
    }
  }
});

for (const [name, dictionary] of [["onboarding", onboarding], ["page text", pageText], ["random-all quiz", randomAllCopy], ["update notification", updateCopy], ["manual update", manualUpdateCopy]]) {
  test(name + " dictionaries cover all 11 locales with identical, non-empty keys", () => {
    assert.deepEqual(Object.keys(dictionary).sort(), [...locales].sort());
    const expected = Object.keys(dictionary.fr).sort();
    for (const locale of locales) {
      assert.deepEqual(Object.keys(dictionary[locale]).sort(), expected, locale + " key parity");
      for (const key of expected) {
        assert.equal(typeof dictionary[locale][key], "string", locale + "." + key + " type");
        assert.ok(dictionary[locale][key].trim(), locale + "." + key + " must not be empty");
      }
    }
  });
}

test("core resolvers do not contain silent cross-locale fallback paths", () => {
  assert.match(appSource, /function t\(key\).*return key;/,
    "Main UI must not silently fall back to French or English");
  assert.match(onboardingSource, /function pageText\(key\).*return key;/,
    "Page text must not silently fall back to English");
  assert.match(onboardingSource, /function tr\(key\).*return key;/,
    "Onboarding copy must not silently fall back to English");
  assert.match(randomAllSource, /function tr\(\)\{return copy\[language\(\)\]\|\|\{\};\}/,
    "Grand Mix must not silently fall back to English");
  assert.match(updateSource, /const copy=\(\)=>COPY\[language\(\)\]\|\|\{\};/,
    "Update notification must not silently fall back to French");
  assert.doesNotMatch(updateSource, /manualMessages\[language\(\)\]\|\|manualMessages\.fr/);
});
