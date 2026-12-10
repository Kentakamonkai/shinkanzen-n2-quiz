"use strict";

const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const { test } = require("node:test");

test("w2d2_020 expects 先輩 when the speaker joined before Tanaka", () => {
  const questions = [];
  const context = {
    window: { VOCABULARY_QUIZ_DATA: { questions } }
  };
  const source = fs.readFileSync(path.join(__dirname, "..", "vocabulary-week2-day2.js"), "utf8");
  vm.runInNewContext(source, context);

  const question = questions.find(item => item.id === "w2d2_020");
  assert.ok(question, "question w2d2_020 exists");
  assert.match(question.prompt, /一年早く入社/);
  assert.equal(question.choices[question.answer], "先輩");
  assert.notEqual(question.choices[question.answer], "後輩");

  const canonical = JSON.parse(fs.readFileSync(
    path.join(__dirname, "..", "data", "kotoba-vocabulary.v1.json"),
    "utf8"
  )).find(item => item.id === "w2d2_020");
  assert.ok(canonical, "canonical question w2d2_020 exists");
  assert.equal(
    canonical.choices.find(choice => choice.id === canonical.answer.choiceId)?.text,
    "先輩"
  );
});
