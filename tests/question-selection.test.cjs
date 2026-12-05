"use strict";

const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const { test } = require("node:test");

const root = path.resolve(__dirname, "..");
const read = (name) => fs.readFileSync(path.join(root, name), "utf8");
const app = read("app.js");

function loadSelection() {
  const start = app.indexOf("function questionRunKey(question){");
  const end = app.indexOf("\n\n\nfunction allSessions()", start);
  assert.notEqual(start, -1, "shared question selection helper exists");
  assert.notEqual(end, -1, "shared question selection helper has a clear end");
  const source = app.slice(start, end);
  const window = {};
  const sandbox = {
    window,
    player: { questionHistory: {} },
    shuffle: (items) => items.slice().reverse(),
    questionReviewKey: (question) => String(question.id || question.prompt),
    questionReviewRank: () => 0,
    recordQuestionAttempt: () => {}
  };
  vm.runInNewContext(source, sandbox);
  return window.studyQuestionSelection;
}

test("shared selection removes identical prompts even when their IDs differ", () => {
  const selection = loadSelection();
  const first = { id: "first", prompt: "電車が（　）", choices: ["来る", "行く", "見る", "食べる"], answer: 0, kind: "blank" };
  const duplicate = { ...first, id: "second" };
  const distinct = { id: "third", prompt: "雨が（　）", choices: ["降る", "行く", "見る", "食べる"], answer: 0, kind: "blank" };
  assert.equal(selection.uniqueQuestions([first, duplicate, distinct]).length, 2);
});

test("shared selection recognizes duplicates when answer choices are reordered", () => {
  const selection = loadSelection();
  const first = { id: "first", prompt: "彼は学生（　）", choices: ["です", "ます", "でした", "だ"], answer: 0, kind: "blank" };
  const duplicate = { id: "second", prompt: "彼は学生（　）", choices: ["だ", "でした", "です", "ます"], answer: 2, kind: "blank" };
  assert.equal(selection.selectQuestions([first, duplicate], "n2", 100).length, 1);
});

test("index selection returns unique bank positions and preserves the first occurrence", () => {
  const selection = loadSelection();
  const bank = [
    { id: "a", prompt: "同じ質問", choices: ["正解", "違う1", "違う2", "違う3"], answer: 0 },
    { id: "b", prompt: "同じ質問", choices: ["違う3", "正解", "違う2", "違う1"], answer: 1 },
    { id: "c", prompt: "別の質問", choices: ["正解", "違う1", "違う2", "違う3"], answer: 0 }
  ];
  assert.deepEqual(Array.from(selection.uniqueIndices([0, 1, 2], bank)), [0, 2]);
});

test("Smart Review no longer pads a small pool by recycling its questions", () => {
  assert.match(app, /const questions=window\.studyQuestionSelection\?\.uniqueQuestions\(pool\)\|\|pool;\s*return \{questions:shuffle\(questions\)\.slice\(0,25\)\};/);
  assert.doesNotMatch(app, /while\(questions\.length<25\)questions\.push\(\{\.\.\.shuffled\[questions\.length%shuffled\.length\]\}\)/);
});

test("N2 and Random All apply the shared duplicate guard before creating a run", () => {
  assert.match(read("n2.js"), /uniqueIndices\(pool,DATA\.questions\)/);
  assert.match(read("random-all-quiz.js"), /studyQuestionSelection\?\.questionKey\(q\)/);
});
