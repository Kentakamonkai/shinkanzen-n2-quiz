"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const { buildReport, SUBJECT_ORDER } = require("../random-all-results.js");

const questions = [
  { id: "n2-1", _randomSubject: "文法N2", ch: 3, grammar: "N2 pattern", answer: 0 },
  { id: "n3-1", _randomSubject: "文法N3", block: "J", grammar: "N3 pattern", answer: 1 },
  { id: "vocab-1", _randomSubject: "語彙", week: 2, day: 2, term: "語彙項目", answer: 2 },
  { id: "theme-vocab-1", _randomSubject: "テーマ別", _randomSubcategory: "語彙", _randomChapter: 4, term: "テーマ語彙", answer: 0 },
  { id: "theme-kanji-1", _randomSubject: "テーマ別", _randomSubcategory: "漢字", _randomChapter: 4, word: "テーマ漢字", answer: 0 },
  { id: "kanji-1", _randomSubject: "漢字", step: 2, number: 35, word: "学習漢字", answer: 3 }
];

test("Random All result breakdown contains all five subjects in the required order", () => {
  const report = buildReport({ questions, order: [0, 1, 2, 3, 4, 5], answers: { 0: 0, 1: 1, 2: 0, 3: 0, 4: 2, 5: 3 } });
  assert.deepEqual(report.subjects.map(row => row.subject), SUBJECT_ORDER);
  for (const row of report.subjects) assert.ok(row.total > 0, row.subject + " must be represented");
});

test("Vocabulary review points retain both subject and week/day context", () => {
  const report = buildReport({ questions, order: [2], answers: { 0: 0 } });
  assert.equal(report.reviewPoints[0].subject, "語彙");
  assert.equal(report.reviewPoints[0].items[0].unit.label, "第2週 · 第2日");
  assert.equal(report.reviewPoints[0].items[0].label, "第2週 · 第2日");
});

test("Theme-by-topic vocabulary and kanji stay grouped under テーマ別", () => {
  const report = buildReport({ questions, order: [3, 4], answers: { 0: 1, 1: 1 } });
  const theme = report.subjects.find(row => row.subject === "テーマ別");
  assert.equal(theme.total, 2);
  assert.deepEqual(theme.units.map(unit => unit.category).sort(), ["漢字", "語彙"]);
  assert.equal(report.reviewPoints.length, 1);
  assert.equal(report.reviewPoints[0].subject, "テーマ別");
});

test("Standalone kanji review points retain the step and kanji identity", () => {
  const report = buildReport({ questions, order: [5], answers: { 0: 0 } });
  const group = report.reviewPoints.find(row => row.subject === "漢字");
  assert.equal(group.items[0].unit.label, "ステップ 2");
  assert.equal(group.items[0].label, "学習漢字");
});

test("Legacy source metadata is classified without collapsing N3, vocabulary, theme and kanji", () => {
  const legacy = [
    { _sourceSubject: "grammar", ch: 2, answer: 0 },
    { _sourceSubject: "n3", block: "B", answer: 0 },
    { _sourceSubject: "vocabulary", week: 1, day: 3, answer: 0 },
    { _sourceSubject: "theme-betsu-kanji", answer: 0 },
    { _sourceSubject: "kanji", step: 1, word: "漢字", answer: 0 }
  ];
  const report = buildReport({ questions: legacy, order: [0, 1, 2, 3, 4], answers: { 0: 0, 1: 0, 2: 0, 3: 0, 4: 0 } });
  assert.deepEqual(report.subjects.filter(row => row.total).map(row => row.subject), SUBJECT_ORDER);
});
