"use strict";

const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const { test } = require("node:test");

const root = path.resolve(__dirname, "..");
const app = fs.readFileSync(path.join(root, "app.js"), "utf8");

function extractFunction(name) {
  const start = app.indexOf("function " + name + "(");
  assert.notEqual(start, -1, "missing " + name);
  const opening = app.indexOf("{", start);
  let depth = 0, quote = null, escaped = false, lineComment = false, blockComment = false;
  for (let i = opening; i < app.length; i++) {
    const c = app[i], n = app[i + 1];
    if (lineComment) { if (c === "\n") lineComment = false; continue; }
    if (blockComment) { if (c === "*" && n === "/") { blockComment = false; i++; } continue; }
    if (quote) {
      if (escaped) escaped = false;
      else if (c === "\\") escaped = true;
      else if (c === quote) quote = null;
      continue;
    }
    if (c === "/" && n === "/") { lineComment = true; i++; continue; }
    if (c === "/" && n === "*") { blockComment = true; i++; continue; }
    if (c === '"' || c === "'" || c === "`") { quote = c; continue; }
    if (c === "{") depth++;
    if (c === "}" && --depth === 0) return app.slice(start, i + 1);
  }
  throw new Error("unclosed function " + name);
}

function loadResolver(lang = "fr") {
  const sandbox = {
    window: { ACTIVE_QUIZ_DATA: null, N2_QUESTION_TRANSLATIONS: { fr: ["N2 fallback"] } },
    DATA: { questions: [] },
    state: { lang },
    t: key => key,
    isVocabularyQuestion: () => false,
    localizedVocabularyDefinition: () => "definition"
  };
  vm.runInNewContext(extractFunction("localizedTranslation"), sandbox);
  return sandbox.localizedTranslation;
}

test("REPRO KOT-009: a saved random-all session is reconstructed from the N2 bank", () => {
  const n2 = { questions: [{ id: "n2-only" }] };
  const mixed = { questions: [{ id: "mix-n3" }, { id: "mix-kanji" }], _randomAll: true };
  const sandbox = { window: { GRAMMAR_QUIZ_DATA: n2 }, DATA: n2, BOSS_QUIZ_DATA: { questions: [] } };
  vm.runInNewContext(extractFunction("sessionQuizBank"), sandbox);
  const restored = sandbox.sessionQuizBank({ subjectId: "random-all", order: [0, 1], answers: { 0: 0 } });
  assert.equal(mixed.questions.length, 2);
  assert.strictEqual(restored, n2);
  assert.notStrictEqual(restored, mixed);
});

test("REPRO KOT-010: generic feedback ignores the N3 promptTranslations field", () => {
  const resolve = loadResolver("fr");
  const question = {
    id: "mix-n3-example",
    _sourceSubject: "n3",
    promptTranslations: { fr: "Traduction française attendue" }
  };
  assert.equal(resolve(question), "translationUnavailable");
});

test("REPRO KOT-005: generic feedback does not recognize the n3-grammar source label", () => {
  const resolve = loadResolver("fr");
  const question = {
    id: "n3-generated-001",
    _sourceSubject: "n3-grammar",
    translationIndex: -1,
    promptTranslations: { fr: "Traduction N3 attendue" }
  };
  assert.equal(resolve(question), "translationUnavailable");
});

test("REPRO KOT-011: Boss kanji feedback treats a Japanese example as a French translation", () => {
  const resolve = loadResolver("fr");
  const question = {
    id: "boss-kanji-1",
    _sourceSubject: "kanji",
    meaning: "彼は毎朝駅まで歩いている。"
  };
  assert.equal(resolve(question), question.meaning);
});

test("REPRO KOT-008: generic feedback has no localized translation for theme-betsu grammar", () => {
  const resolve = loadResolver("fr");
  const question = {
    id: "theme-betsu-grammar-1",
    _sourceSubject: "theme-betsu-grammar",
    meaning: "Sens grammatical en français",
    example: "雨が降っている。"
  };
  assert.equal(resolve(question), "translationUnavailable");
});

test("random-all session creation does not persist its mixed bank", () => {
  const start = app.indexOf("function startSession(");
  const end = app.indexOf("\nfunction ", start + 20);
  const body = app.slice(start, end);
  assert.match(body, /const isRandomAll=!!bank\._randomAll/);
  assert.doesNotMatch(body, /randomAllQuestionBank\s*:/);
  assert.doesNotMatch(body, /randomAllQuestionBank\s*=/);
});
