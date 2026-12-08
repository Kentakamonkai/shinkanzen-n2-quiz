"use strict";

const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const { test } = require("node:test");

const source = fs.readFileSync(path.join(__dirname, "..", "app.js"), "utf8");
const locales = ["vi", "zh-CN", "zh-TW", "ko", "es", "it", "ne", "my", "fr", "en", "be"];

function extractObject(marker) {
  const markerIndex = source.indexOf(marker);
  assert.notEqual(markerIndex, -1, "Missing " + marker);
  const start = source.indexOf("{", markerIndex);
  let depth = 0, quote = null, escaped = false;
  for (let i = start; i < source.length; i++) {
    const char = source[i];
    if (quote) {
      if (escaped) escaped = false;
      else if (char.charCodeAt(0) === 92) escaped = true;
      else if (char === quote) quote = null;
      continue;
    }
    if (char === '"' || char === "'" || char === "`") quote = char;
    else if (char === "{") depth++;
    else if (char === "}" && --depth === 0) {
      return vm.runInNewContext("(" + source.slice(start, i + 1) + ")");
    }
  }
  throw new Error("Could not extract " + marker);
}

const copy = extractObject("const MIXED_MODE_COPY=");

test("mixed-mode labels cover all 11 locales with identical non-empty keys", () => {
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

test("mixed quiz subjects, timer headers and saved mode labels use localized copy", () => {
  assert.match(source, /modeLabel:mixedModeLabel\(mode,lang\)/);
  assert.match(source, /subjectLabel:isRandomAll\?\(bank\._timeAttackLabel\|\|mixedModeCopy\("randomAll",lang\)\)/);
  assert.match(source, /mixedModeCopy\("timeAttack",state\.lang\)/);
  assert.match(source, /mixedModeCopy\("boss",state\.lang\)/);
  assert.match(source, /state\.subjectId==="random-all"\?mixedModeCopy\("randomMix",state\.lang\)/);
  assert.match(source, /state\.subjectId==="boss-mix"\?mixedModeCopy\("bossMix",state\.lang\)/);
  assert.doesNotMatch(source, /state\.subjectId==="random-all"\?"Lucky Mix"/);
  assert.doesNotMatch(source, /state\.subjectId==="boss-mix"\?"文法・語彙"/);
});

test("Time Attack subject picker covers every canonical subject and all locales", () => {
  const picker = extractObject("const TIME_ATTACK_COPY=");
  assert.deepEqual(Object.keys(picker).sort(), [...locales].sort());
  const expected = Object.keys(picker.fr).sort();
  for (const locale of locales) {
    assert.deepEqual(Object.keys(picker[locale]).sort(), expected, locale + " key parity");
    for (const [key, value] of Object.entries(picker[locale])) {
      assert.equal(typeof value, "string", locale + " / " + key + " must be text");
      assert.ok(value.trim(), locale + " / " + key + " must not be empty");
    }
  }
  for (const subject of ["文法N2", "文法N3", "テーマ別", "語彙", "漢字"]) {
    assert.ok(source.includes('question._randomSubject===subject'), "Time Attack must filter " + subject);
  }
  assert.match(source, /data-time-attack-subject/);
  assert.match(source, /selectBalancedQuestions\?\.\(selectedPool,10\)/);
});
