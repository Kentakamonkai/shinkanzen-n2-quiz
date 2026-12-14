"use strict";
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const { test } = require("node:test");

function loadRandomAll(overrides = {}) {
  const window = {
    KANJI_STUDY_DATA: [],
    THEME_BETSU_DATA: { vocabulary: [], kanji: [], grammar: [] },
    ...overrides
  };
  const document = {
    getElementById: () => null,
    querySelectorAll: () => [],
    documentElement: { lang: "fr" }
  };
  const context = {
    window, document, navigator: { language: "fr", languages: ["fr"] },
    localStorage: { getItem: () => null },
    console, Math, Set, Map, Array, String, Number, Object, BigInt
  };
  vm.runInNewContext(
    fs.readFileSync(path.join(__dirname, "..", "random-all-quiz.js"), "utf8"),
    context,
    { filename: "random-all-quiz.js" }
  );
  return window.randomAllQuiz;
}

test("okurigana suffix extraction preserves the full kana ending", () => {
  const quiz = loadRandomAll();
  assert.equal(quiz.okuriganaSuffix("借りる"), "りる");
  assert.equal(quiz.okuriganaSuffix("危ない"), "ない");
  assert.equal(quiz.okuriganaSuffix("借金"), "");
});

test("kanji reading choices never expose an okurigana-only answer fragment", () => {
  const quiz = loadRandomAll();
  const pool = [
    { word: "借りる", reading: "かりる", kanji: "借" },
    { word: "足りる", reading: "たりる", kanji: "足" },
    { word: "降りる", reading: "おりる", kanji: "降" },
    { word: "懲りる", reading: "こりる", kanji: "懲" },
    { word: "りる", reading: "りる", kanji: "" },
    { word: "借金", reading: "しゃっきん", kanji: "借" }
  ];
  const result = quiz.kanjiReadingChoices("借りる", "かりる", pool, "借");
  assert.ok(result);
  assert.equal(result.choices.length, 4);
  assert.equal(result.choices.filter(choice => choice === "かりる").length, 1);
  for (const choice of result.choices) {
    assert.ok(choice.endsWith("りる"), choice + " must preserve the target okurigana");
    assert.ok(Array.from(choice).length > Array.from("りる").length,
      choice + " must contain a reading before the okurigana");
  }
  assert.ok(!result.choices.includes("りる"));
  assert.equal(result.choices[result.answer], "かりる");
});

test("reading distractors prioritize plausible phonetic neighbours", () => {
  const quiz = loadRandomAll();
  assert.equal(quiz.editDistance("かり", "たり"), 1);
  assert.equal(quiz.sharesLookalikeKanji("未然", "末期"), true);
  assert.equal(quiz.sharesLookalikeKanji("借りる", "危険"), false);
});

test("random-all kanji question generation applies the okurigana-safe choices", () => {
  const quiz = loadRandomAll({
    KANJI_STUDY_DATA: [
      { step: 2, number: 1, kanji: "借", word: "借りる", reading: "かりる", example: "本を借りる。" },
      { step: 2, number: 2, kanji: "足", word: "足りる", reading: "たりる", example: "時間が足りる。" },
      { step: 2, number: 3, kanji: "降", word: "降りる", reading: "おりる", example: "駅で降りる。" },
      { step: 2, number: 4, kanji: "懲", word: "懲りる", reading: "こりる", example: "失敗に懲りる。" }
    ]
  });
  const questions = quiz.collectQuestions();
  const question = questions.find(item => item.word === "借りる");
  assert.ok(question);
  assert.equal(question.choices.length, 4);
  assert.ok(question.choices.every(choice => choice.endsWith("りる")));
  assert.ok(!question.choices.includes("りる"));
  assert.equal(question.choices[question.answer], "かりる");
});
