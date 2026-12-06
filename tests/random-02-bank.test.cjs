"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

function makeQuestion(id, subject, extra = {}) {
  return {
    id,
    prompt: "問題 " + id,
    choices: ["正解", "選択肢B", "選択肢C", "選択肢D"],
    answer: 0,
    _sourceSubject: subject,
    ...extra
  };
}

function loadRandomAllQuiz() {
  const themeVocabulary = [
    [1, "語彙A", "ごいA", "意味A"],
    [1, "語彙B", "ごいB", "意味B"],
    [2, "語彙C", "ごいC", "意味C"],
    [2, "語彙D", "ごいD", "意味D"]
  ];
  const themeGrammar = [
    [1, "文型A", "意味A", "形A", ["例文A"]],
    [1, "文型B", "意味B", "形B", ["例文B"]],
    [2, "文型C", "意味C", "形C", ["例文C"]],
    [2, "文型D", "意味D", "形D", ["例文D"]]
  ];
  const themeKanji = [
    [1, "テーマ漢字A", "よみA", "A"],
    [1, "テーマ漢字B", "よみB", "A"],
    [2, "テーマ漢字C", "よみC", "B"],
    [2, "テーマ漢字D", "よみD", "B"]
  ];
  const kanjiStudy = [
    { step: 1, number: 1, word: "学習漢字A", reading: "がくしゅうA" },
    { step: 1, number: 2, word: "学習漢字B", reading: "がくしゅうB" },
    { step: 2, number: 3, word: "学習漢字C", reading: "がくしゅうC" },
    { step: 2, number: 4, word: "学習漢字D", reading: "がくしゅうD" }
  ];
  const window = {
    GRAMMAR_QUIZ_DATA: { questions: [makeQuestion("n2-1", "grammar", { ch: 3 })] },
    N3_QUIZ_DATA: { questions: [makeQuestion("n3-1", "n3", { block: "J" })] },
    VOCABULARY_QUIZ_DATA: { questions: [makeQuestion("vocab-1", "vocabulary", { week: 2, day: 2 })] },
    THEME_BETSU_DATA: { vocabulary: themeVocabulary, grammar: themeGrammar, kanji: themeKanji },
    KANJI_STUDY_DATA: kanjiStudy,
    studyQuestionSelection: {
      questionKey: question => String(question.id),
      selectQuestions: (pool, _subject, limit) => pool.slice(0, limit)
    }
  };
  const elements = {
    "random-all-counts": { addEventListener() {} },
    "random-all-start": { addEventListener() {} }
  };
  const document = {
    getElementById(id) { return elements[id] || null; },
    querySelectorAll() { return []; }
  };
  const context = {
    window,
    document,
    navigator: { languages: ["fr-FR"], language: "fr-FR" },
    localStorage: { getItem() { return "fr"; } },
    alert() {}
  };
  const source = fs.readFileSync(path.join(__dirname, "..", "random-all-quiz.js"), "utf8");
  vm.runInNewContext(source, context, { filename: "random-all-quiz.js" });
  return window.randomAllQuiz;
}

test("Random All collects eligible questions from all five required subjects", () => {
  const quiz = loadRandomAllQuiz();
  const questions = quiz.collectQuestions();
  const counts = JSON.parse(JSON.stringify(quiz.subjectCounts(questions)));
  for (const subject of ["文法N2", "文法N3", "語彙", "テーマ別", "漢字"]) {
    assert.ok(counts[subject] > 0, subject + " must have eligible Random All questions");
  }
});

test("Theme-by-topic kanji stays under テーマ別 while the study kanji bank stays under 漢字", () => {
  const questions = loadRandomAllQuiz().collectQuestions();
  const themeKanji = questions.find(question => question.id === "mix-theme-kanji-0");
  const studyKanji = questions.find(question => question.id === "mix-kanji-study-0");
  assert.equal(themeKanji?._sourceSubject, "theme-betsu-kanji");
  assert.equal(themeKanji?._randomSubject, "テーマ別");
  assert.equal(themeKanji?._randomSubcategory, "漢字");
  assert.equal(themeKanji?.group, "A");
  assert.equal(studyKanji?._randomSubject, "漢字");
});

test("Random All guarantees at least one question from every available subject", () => {
  const quiz = loadRandomAllQuiz();
  const questions = quiz.collectQuestions();
  const selected = quiz.selectBalancedQuestions(questions, 10);
  const counts = JSON.parse(JSON.stringify(quiz.subjectCounts(selected)));
  assert.equal(selected.length, 10);
  for (const subject of ["文法N2", "文法N3", "語彙", "テーマ別", "漢字"]) {
    assert.ok(counts[subject] >= 1, subject + " must be represented in a 10-question challenge");
  }
  assert.equal(new Set(selected.map(question => question.id)).size, selected.length);
});

test("Random All does not invent a subject when its eligible question pool is empty", () => {
  const quiz = loadRandomAllQuiz();
  const questions = quiz.collectQuestions().filter(question => question._randomSubject !== "テーマ別");
  const selected = quiz.selectBalancedQuestions(questions, 10);
  const counts = JSON.parse(JSON.stringify(quiz.subjectCounts(selected)));
  assert.equal(counts["テーマ別"], 0);
  assert.ok(counts["文法N2"] >= 1);
  assert.ok(counts["文法N3"] >= 1);
  assert.ok(counts["語彙"] >= 1);
  assert.ok(counts["漢字"] >= 1);
});
