"use strict";

const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const app = fs.readFileSync(path.resolve(__dirname, "../app.js"), "utf8");
const locales = ["fr", "en", "vi", "zh-CN", "zh-TW", "ko", "es", "it", "ne", "my", "be"];

test("repeat-question messages are refreshed from the active locale", () => {
  const start = app.indexOf("const REPEAT_QUESTION_COPY=");
  const end = app.indexOf(";\nfunction repeatQuestionCopy", start);
  assert.notEqual(start, -1, "repeat-question translations exist");
  assert.notEqual(end, -1, "repeat-question translations are terminated");
  const dictionary = app.slice(start, end);

  for (const locale of locales) {
    assert.match(dictionary, new RegExp('"' + locale + '"\\s*:'), locale + " translation exists");
  }

  const helperStart = app.indexOf("function renderRepeatQuestionCopy()");
  const helperEnd = app.indexOf("\n}", helperStart);
  assert.notEqual(helperStart, -1, "localized UI refresh helper exists");
  const helper = app.slice(helperStart, helperEnd);
  for (const id of ["question-repeat-link", "question-repeat-never", "repeat-question-reason-title", "repeat-question-cancel"]) {
    assert.ok(helper.includes(id), id + " is refreshed");
  }
  assert.ok(helper.includes('data-repeat-reason="question_error"'));
  assert.ok(helper.includes('data-repeat-reason="other"'));
  assert.ok(helper.includes("#repeat-question-reason .eyebrow"));

  assert.match(app, /state\.lang=code;\s*renderRepeatQuestionCopy\(\);/);
  assert.match(app, /function renderQuestion\(\)[\s\S]*?renderRepeatQuestionCopy\(\);/);
  assert.match(app, /question-repeat-never.*?renderRepeatQuestionCopy\(\)/);
});
