"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const root = path.join(__dirname, "..");
const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
const courseScript = fs.readFileSync(path.join(root, "courses-chuukyu1.js"), "utf8");
const bridgeScript = fs.readFileSync(path.join(root, "vocabulary-bridge.js"), "utf8");
const serviceWorker = fs.readFileSync(path.join(root, "service-worker.js"), "utf8");
const bank = JSON.parse(fs.readFileSync(path.join(root, "data/kotoba-vocabulary.v1.json"), "utf8"));
const locales = ["fr", "en", "vi", "zh-CN", "zh-TW", "ko", "es", "it", "ne", "my", "be"];

test("Cours 中級1 opens the existing standalone vocabulary study screen", () => {
  const start = html.indexOf('<details class="courses-chuukyu1-block" data-course-block="vocabulary">');
  const end = html.indexOf("</details>", start);
  assert.ok(start >= 0 && end > start, "the standalone vocabulary block must exist");
  const block = html.slice(start, end);
  assert.match(block, /courses-chuukyu1-open-vocabulary/);
  assert.match(block, /data-course-home="openVocabulary"/);
  assert.match(html, /<section id="screen-vocabulary"/);
  assert.match(courseScript, /screen\("vocabulary"\)/);
  assert.match(bridgeScript, /vocabulary-day-selector/);
  assert.match(html, /<script src="vocabulary-bridge\.js\?/);
});

test("all 606 canonical standalone vocabulary questions are grouped into 18 week/day units", () => {
  assert.equal(bank.length, 606);
  const expected = [
    [37,33,24,37,34,26],
    [20,33,33,26,29,26],
    [48,41,29,37,43,50]
  ];
  for (let week = 1; week <= 3; week++) {
    for (let day = 1; day <= 6; day++) {
      const rows = bank.filter(row => row.week === week && row.day === day);
      assert.equal(rows.length, expected[week - 1][day - 1], `week ${week}, day ${day}`);
      for (const row of rows) {
        assert.equal(row.chapter, `week-${week}-day-${day}`);
        assert.equal(row.kind, "choice");
        assert.equal(row.source.language, "ja");
        assert.ok(row.source.prompt.trim());
        assert.equal(row.choices.length, 4);
        assert.ok(row.choices.some(choice => choice.id === row.answer.choiceId));
      }
    }
  }
});

test("vocabulary definitions stay in the selected locale and retain their review status", () => {
  for (const row of bank) {
    for (const locale of locales) {
      const translation = row.translations && row.translations[locale];
      assert.ok(translation, `missing ${locale} definition for ${row.id}`);
      assert.equal(typeof translation.definition, "string");
      assert.ok(translation.definition.trim(), `empty ${locale} definition for ${row.id}`);
      assert.equal(translation.status, "needs_review", `unexpected validation status for ${row.id} / ${locale}`);
    }
  }
});

test("the vocabulary launch action is localized in all 11 application languages", () => {
  for (const locale of locales) {
    const key = locale === "zh-CN" || locale === "zh-TW" ? `"${locale}":` : `${locale}:`;
    assert.ok(courseScript.includes(key), `missing localized vocabulary action for ${locale}`);
  }
  assert.match(courseScript, /VOCABULARY_ACTION_COPY/);
  assert.match(courseScript, /openVocabulary/);
});

test("the PWA cache version is refreshed for the vocabulary course entry point", () => {
  assert.match(serviceWorker, /akamonkai-study-pwa-v159/);
  assert.ok(serviceWorker.includes('"./courses-chuukyu1.js"'));
  assert.ok(serviceWorker.includes('"./vocabulary-bridge.js"'));
});
