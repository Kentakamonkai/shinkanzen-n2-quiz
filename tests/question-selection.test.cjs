"use strict";

const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const { test } = require("node:test");

const root = path.resolve(__dirname, "..");
const read = (name) => fs.readFileSync(path.join(root, name), "utf8");
const app = read("app.js");

function loadSelection(history = {}) {
  const start = app.indexOf("const QUESTION_REVIEW_DAY=");
  const end = app.indexOf("\n\n\nfunction allSessions()", start);
  assert.notEqual(start, -1, "shared question review engine exists");
  assert.notEqual(end, -1, "shared question review engine has a clear end");
  const source = app.slice(start, end);
  const window = {};
  const player = { questionHistory: history };
  const sandbox = {
    window,
    player,
    shuffle: (items) => items.slice().reverse(),
    savePlayer: () => {}
  };
  vm.runInNewContext(source, sandbox);
  return { selection: window.studyQuestionSelection, player };
}

const makeQuestion = (id, prompt = "電車が（　）", choices = ["来る", "行く", "見る", "食べる"], answer = 0) => ({
  id, prompt, choices, answer, kind: "blank", _sourceSubject: "grammar"
});


test("theme-betsu kanji A/B identities remain distinct despite identical words and readings", () => {
  const { selection } = loadSelection();
  const words = ["宣伝", "景色", "小判", "様子"];
  const pairs = words.flatMap((word, index) => ["A", "B"].map(group => ({
    id: "theme-kanji-" + index + "-" + group,
    prompt: word,
    answer: "reading-" + index,
    choices: [],
    type: "text",
    group,
    _sourceSubject: "theme-betsu-kanji"
  })));
  assert.equal(selection.uniqueQuestions(pairs).length, 8);
  for (let index = 0; index < pairs.length; index += 2) {
    assert.notEqual(selection.questionKey(pairs[index]), selection.questionKey(pairs[index + 1]));
  }
});

test("shared selection removes identical prompts even when their IDs differ", () => {
  const { selection } = loadSelection();
  const first = makeQuestion("first");
  const duplicate = { ...first, id: "second" };
  const distinct = makeQuestion("third", "雨が（　）", ["降る", "行く", "見る", "食べる"]);
  assert.equal(selection.uniqueQuestions([first, duplicate, distinct]).length, 2);
});

test("shared selection recognizes duplicates when answer choices are reordered", () => {
  const { selection } = loadSelection();
  const first = makeQuestion("first", "彼は学生（　）", ["です", "ます", "でした", "だ"], 0);
  const duplicate = makeQuestion("second", "彼は学生（　）", ["だ", "でした", "です", "ます"], 2);
  assert.equal(selection.selectQuestions([first, duplicate], "n2", 100).length, 1);
});

test("index selection returns unique bank positions and preserves the first occurrence", () => {
  const { selection } = loadSelection();
  const bank = [
    makeQuestion("a", "同じ質問", ["正解", "違う1", "違う2", "違う3"], 0),
    makeQuestion("b", "同じ質問", ["違う3", "正解", "違う2", "違う1"], 1),
    makeQuestion("c", "別の質問", ["正解", "違う1", "違う2", "違う3"], 0)
  ];
  assert.deepEqual(Array.from(selection.uniqueIndices([0, 1, 2], bank)), [0, 2]);
});

test("promptless questions keep their own stable IDs instead of collapsing into one review item", () => {
  const { selection } = loadSelection();
  const first = { id: "kanji-row-1", choices: ["漢字"], answer: 0, _sourceSubject: "kanji" };
  const second = { id: "kanji-row-2", choices: ["漢字"], answer: 0, _sourceSubject: "kanji" };
  assert.equal(selection.uniqueQuestions([first, second]).length, 2);
  assert.equal(selection.reviewKey(first, "kanji"), "kanji:kanji-row-1");
});

test("a correctly answered question is deferred behind unseen questions", () => {
  const { selection } = loadSelection();
  const learned = makeQuestion("learned");
  const unseen = makeQuestion("unseen", "雨が（　）", ["降る", "行く", "見る", "食べる"]);
  selection.recordAttempt(learned, "grammar-n2", true);
  const chosen = selection.selectQuestions([learned, unseen], "grammar-n2", 1);
  assert.equal(chosen[0].id, "unseen");
  assert.ok(selection.getReviewState(learned, "grammar-n2").dueAt > Date.now());
});

test("incorrect answers become the highest-priority relearning items", () => {
  const { selection } = loadSelection();
  const failed = makeQuestion("failed");
  const unseen = makeQuestion("unseen", "雨が（　）", ["降る", "行く", "見る", "食べる"]);
  selection.recordAttempt(failed, "grammar-n2", false);
  const chosen = selection.selectQuestions([unseen, failed], "grammar-n2", 1);
  assert.equal(chosen[0].id, "failed");
  assert.equal(selection.getReviewState(failed, "grammar-n2").repetitions, 0);
});

test("successful repetitions use expanding 1, 3, and 7 day intervals", () => {
  const { selection } = loadSelection();
  const question = makeQuestion("spaced");
  for (const interval of [1, 3, 7]) {
    selection.recordAttempt(question, "grammar-n2", true);
    const state = selection.getReviewState(question, "grammar-n2");
    assert.equal(state.intervalDays, interval);
    assert.equal(state.repetitions, [1, 3, 7].indexOf(interval) + 1);
  }
});

test("the hidden shadow score rises with correct answers and falls after mistakes", () => {
  const { selection } = loadSelection();
  const question = makeQuestion("shadow-score");
  selection.recordAttempt(question, "grammar-n2", true);
  assert.equal(selection.getReviewState(question, "grammar-n2").shadowScore, 15);
  selection.recordAttempt(question, "grammar-n2", true);
  assert.equal(selection.getReviewState(question, "grammar-n2").shadowScore, 30);
  selection.recordAttempt(question, "grammar-n2", false);
  assert.equal(selection.getReviewState(question, "grammar-n2").shadowScore, 5);
});

test("a lapse resets the interval and makes the question due again", () => {
  const { selection } = loadSelection();
  const question = makeQuestion("lapse");
  selection.recordAttempt(question, "grammar-n2", true);
  selection.recordAttempt(question, "grammar-n2", true);
  selection.recordAttempt(question, "grammar-n2", false);
  const state = selection.getReviewState(question, "grammar-n2");
  assert.equal(state.repetitions, 0);
  assert.equal(state.intervalDays, 0);
  assert.ok(state.dueAt <= Date.now());
  assert.equal(state.lastCorrect, false);
});

test("legacy per-source history remains available during migration", () => {
  const question = makeQuestion("legacy-question");
  const legacyKey = "grammar-n2:legacy-question";
  const { selection } = loadSelection({
    [legacyKey]: { seen: 4, correct: 3, incorrect: 1, lastCorrect: true, updatedAt: Date.now() - 10 * 86400000 }
  });
  const state = selection.getReviewState(question, "grammar-n2");
  assert.equal(state.repetitions, 3);
  assert.equal(state.intervalDays, 7);
  assert.ok(state.dueAt < Date.now());
});

test("legacy history without a timestamp is treated as due instead of sliding forward", () => {
  const question = makeQuestion("legacy-no-date");
  const { selection } = loadSelection({
    "grammar-n2:legacy-no-date": { seen: 2, correct: 2, incorrect: 0, lastCorrect: true }
  });
  assert.ok(selection.getReviewState(question, "grammar-n2").dueAt <= Date.now());
});

test("Smart Review no longer pads a small pool by recycling its questions", () => {
  assert.match(app, /const questions=window\.studyQuestionSelection\?\.uniqueQuestions\(pool\)\|\|pool;/);
  assert.match(app, /studyQuestionSelection\?\.selectQuestions\(questions,"smart-review",25\)/);
  assert.doesNotMatch(app, /while\(questions\.length<25\)questions\.push\(\{\.\.\.shuffled\[questions\.length%shuffled\.length\]\}\)/);
});

test("N2 and Random All apply the shared duplicate guard before creating a run", () => {
  assert.match(read("n2.js"), /uniqueIndices\(pool,DATA\.questions\)/);
  assert.match(read("random-all-quiz.js"), /studyQuestionSelection\?\.questionKey\(q\)/);
  assert.match(read("random-all-quiz.js"), /studyQuestionSelection\?\.selectQuestions\(all,"random-all",count\)/);
});
