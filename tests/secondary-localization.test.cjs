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
  let depth = 0;
  let quote = null;
  let escaped = false;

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
    else if (char === "}") {
      depth--;
      if (depth === 0) return vm.runInNewContext("(" + source.slice(start, index + 1) + ")");
    }
  }
  throw new Error("Could not extract " + marker);
}

function assertLocaleKeys(dictionary, label) {
  assert.deepEqual(Object.keys(dictionary).sort(), [...locales].sort(), label + " locale coverage");
  const expected = Object.keys(dictionary.fr).sort();
  for (const locale of locales) {
    assert.deepEqual(Object.keys(dictionary[locale]).sort(), expected, label + " / " + locale + " key parity");
    for (const [key, value] of Object.entries(dictionary[locale])) {
      assert.notEqual(value, null, label + " / " + locale + " / " + key + " must not be null");
      if (typeof value === "string") assert.ok(value.trim(), label + " / " + locale + " / " + key + " must not be empty");
    }
  }
}

const pwaSource = read("pwa.js");
const companionSource = read("study-companion.js");
const musicSource = read("music-challenges.js");
const pwaCopy = extractObject(pwaSource, "const copy =");
const noticeCopy = extractObject(pwaSource, "const noticeCopy =");
const companionCopy = extractObject(companionSource, "const copy =");
const musicCopy = extractObject(musicSource, "const COPY =");
const songs = extractObject(musicSource, "const SONGS =");

test("PWA install instructions cover all 11 locales with complete matching keys", () => {
  assertLocaleKeys(pwaCopy, "PWA install copy");
  assertLocaleKeys(noticeCopy, "PWA install notice");
  for (const locale of locales) {
    for (const key of ["button", "title", "install", "done", "android", "ios", "other"]) {
      assert.equal(typeof pwaCopy[locale][key], "string", locale + " / " + key);
    }
    assert.equal(typeof noticeCopy[locale].kicker, "string", locale + " / kicker");
    assert.equal(typeof noticeCopy[locale].close, "string", locale + " / close");
  }
});

test("study companion copy covers all 11 locales and keeps all three offers aligned", () => {
  assertLocaleKeys(companionCopy, "Study companion");
  for (const locale of locales) {
    for (const key of ["bubble", "title", "desc"]) {
      assert.equal(companionCopy[locale][key].length, 3, locale + " / " + key + " must contain three offers");
      assert.ok(companionCopy[locale][key].every((value) => typeof value === "string" && value.trim()), locale + " / " + key + " values");
    }
    for (const key of ["accept", "decline", "close", "hint", "avatarLabel"]) {
      assert.equal(typeof companionCopy[locale][key], "string", locale + " / " + key);
      assert.ok(companionCopy[locale][key].trim(), locale + " / " + key + " must not be empty");
    }
  }
});

test("music challenge prompts and feedback cover all 11 locales", () => {
  assertLocaleKeys(musicCopy, "Music challenge feedback");
  assert.deepEqual(Object.keys(songs).sort(), [...locales].sort(), "Music challenge song locale coverage");
  const songKeys = Object.keys(songs.fr).sort();
  for (const locale of locales) {
    assert.deepEqual(Object.keys(songs[locale]).sort(), songKeys, locale + " song key parity");
    assert.equal(typeof songs[locale].title, "string");
    assert.equal(typeof songs[locale].line, "string");
    assert.equal(songs[locale].options.length, 4);
    assert.equal(songs[locale].options.filter((option) => option === songs[locale].answer).length, 1, locale + " answer must appear exactly once");
    for (const key of Object.keys(musicCopy.fr)) assert.ok(musicCopy[locale][key].trim(), locale + " / " + key);
  }
});

test("PWA and study companion accessibility labels are localized, not hardcoded in English", () => {
  assert.match(pwaSource, /pwa-notice-kicker"\)\.textContent\s*=\s*c\.kicker/);
  assert.match(pwaSource, /setAttribute\("aria-label",\s*c\.close\)/);
  assert.match(pwaSource, /close\.textContent\s*=\s*noticeText\(\)\.close/);
  assert.doesNotMatch(pwaSource, /aria-label="Dismiss"|aria-label="Close"|>QUICK ACCESS</);

  assert.match(companionSource, /avatarLabel/);
  assert.match(companionSource, /setAttribute\("aria-label",\s*t\.avatarLabel\)/);
  assert.match(companionSource, /setAttribute\("aria-label",\s*t\.close\)/);
  assert.doesNotMatch(companionSource, /aria-label="Open study suggestion"|aria-label="Close"/);
});

test("music challenge feedback is announced to assistive technology", () => {
  assert.match(musicSource, /feedback\.setAttribute\("role",\s*"status"\)/);
  assert.match(musicSource, /feedback\.setAttribute\("aria-live",\s*"polite"\)/);
});

test("secondary localization assets have refreshed cache versions", () => {
  const html = read("index.html");
  for (const file of ["pwa.js", "music-challenges.js"]) {
    assert.ok(html.includes(file + "?v=20261205-secondary-i18n1"), file + " cache version");
  }
  assert.ok(html.includes("study-companion.js?v=20261214-settings-logo-companion1"), "study-companion.js cache version");
});
