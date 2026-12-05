"use strict";

const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { test } = require("node:test");

const appSource = fs.readFileSync(path.join(__dirname, "..", "app.js"), "utf8");
const locales = ["vi", "zh-CN", "zh-TW", "ko", "es", "it", "ne", "my", "fr", "en", "be"];

function extractJsonAssignment(source, marker) {
  const markerIndex = source.indexOf(marker);
  assert.notEqual(markerIndex, -1, "Missing " + marker);
  const start = source.indexOf("{", markerIndex);
  let depth = 0;
  let quote = false;
  let escaped = false;
  for (let index = start; index < source.length; index++) {
    const char = source[index];
    if (quote) {
      if (escaped) escaped = false;
      else if (char === "\\\\") escaped = true;
      else if (char === '"') quote = false;
      continue;
    }
    if (char === '"') quote = true;
    else if (char === "{") depth++;
    else if (char === "}") {
      depth--;
      if (depth === 0) return JSON.parse(source.slice(start, index + 1));
    }
  }
  throw new Error("Could not parse " + marker);
}

const copy = extractJsonAssignment(appSource, "const APP_RUNTIME_COPY=");

test("runtime copy contains all 11 supported locales with identical keys", () => {
  assert.deepEqual(Object.keys(copy).sort(), [...locales].sort());
  const expected = Object.keys(copy.fr).sort();
  for (const locale of locales) {
    assert.deepEqual(Object.keys(copy[locale]).sort(), expected, locale + " key parity");
    for (const [key, value] of Object.entries(copy[locale])) {
      assert.equal(typeof value, "string", locale + " / " + key + " must be text");
      assert.ok(value.trim(), locale + " / " + key + " must not be empty");
    }
  }
});

test("runtime placeholders are consistent across every locale", () => {
  const placeholders = (value) => [...value.matchAll(new RegExp("\\\\{(\\\\w+)\\\\}", "g"))].map((match) => match[1]).sort();
  const expectedKeys = Object.keys(copy.fr).sort();
  for (const locale of locales) {
    for (const key of expectedKeys) {
      assert.deepEqual(placeholders(copy[locale][key]), placeholders(copy.fr[key]), locale + " / " + key + " placeholders");
    }
  }
});

test("dashboard missions and game alerts use the localized runtime copy", () => {
  for (const key of ["level", "dailyDoneReward", "dailyDone", "dailyRemaining", "smartNoErrors", "bossNotEnough", "timedOut"]) {
    assert.ok(appSource.includes('appCopy("' + key + '"'), "Missing runtime usage: " + key);
  }
  assert.ok(!appSource.includes('textContent="Niveau "+level.level'));
  assert.ok(!appSource.includes('alert("Aucune erreur personnelle'));
  assert.ok(!appSource.includes('alert("Il n’y a pas assez de questions'));
});

test("Boss and subject result labels use localized runtime copy", () => {
  for (const key of ["bossDefeated", "battleFinished", "bossLabel", "heartsLabel", "bossVictoryReward", "bossNoVictoryReward", "kanjiResultTitle", "kanjiStepResults", "n3PartialTitle", "n3FinalTitle", "n3ChapterResults", "bossPartialTitle", "bossFinalTitle", "bossSubjectResults"]) {
    assert.ok(appSource.includes('appCopy("' + key + '"'), "Missing result translation: " + key);
  }
});
