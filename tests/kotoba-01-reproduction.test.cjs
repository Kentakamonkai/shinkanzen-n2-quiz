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
  vm.runInNewContext(extractFunction("canonicalQuestionTranslation"), sandbox);
  vm.runInNewContext(extractFunction("localizedTranslation"), sandbox);
  return sandbox.localizedTranslation;
}

test("REPRO KOT-009: random-all sessions restore their exact saved mixed bank and reject legacy saves without one", () => {
  const n2 = { questions: [{ id: "n2-only" }] };
  const mixed = { questions: [{ id: "mix-n3" }, { id: "mix-kanji" }], _randomAll: true };
  const sandbox = { window: { GRAMMAR_QUIZ_DATA: n2 }, DATA: n2, BOSS_QUIZ_DATA: { questions: [] }, mixed };
  vm.runInNewContext(extractFunction("sessionQuizBank"), sandbox);
  const restored = sandbox.sessionQuizBank({ subjectId: "random-all", randomAllQuestionBank: mixed.questions });
  assert.deepEqual(Array.from(restored.questions, q => q.id), ["mix-n3", "mix-kanji"]);
  assert.equal(restored._randomAll, true);
  assert.notStrictEqual(restored, n2);
  const legacy = sandbox.sessionQuizBank({ subjectId: "random-all", order: [0, 1], answers: { 0: 0 } });
  assert.deepEqual(Array.from(legacy.questions), []);
});

test("KOT-VERIFY-009: generic feedback resolves the N3 sentence translation by locale", () => {
  const question = {
    id: "mix-n3-example",
    _sourceSubject: "n3",
    promptTranslations: { fr: "Traduction française attendue", en: "Expected English translation" }
  };
  assert.equal(loadResolver("fr")(question), "Traduction française attendue");
  assert.equal(loadResolver("en")(question), "Expected English translation");
  assert.equal(loadResolver("it")(question), "translationUnavailable");
});

test("KOT-VERIFY-009: generic feedback recognizes the legacy n3-grammar source label", () => {
  const question = {
    id: "n3-generated-001",
    _sourceSubject: "n3-grammar",
    translationIndex: -1,
    promptTranslations: { fr: "Traduction N3 attendue" }
  };
  assert.equal(loadResolver("fr")(question), "Traduction N3 attendue");
});

test("KOT-VERIFY-010: Boss kanji feedback never uses a Japanese example as a localized translation", () => {
  const resolve = loadResolver("fr");
  const question = {
    id: "boss-kanji-1",
    _sourceSubject: "kanji",
    meaning: "彼は毎朝駅まで歩いている。"
  };
  assert.equal(resolve(question), "translationUnavailable");
  assert.equal(loadResolver("es")({ ...question, translations: { es: "Traducción española verificada" } }), "Traducción española verificada");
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

test("random-all session creation persists a snapshot of its mixed bank", () => {
  const start = app.indexOf("function startSession(");
  const end = app.indexOf("\nfunction ", start + 20);
  const body = app.slice(start, end);
  assert.match(body, /const isRandomAll=!!bank\._randomAll/);
  assert.match(body, /randomAllQuestionBank:isRandomAll\?bank\.questions\.slice\(\):null/);
});


const locales = ["fr", "en", "vi", "zh-CN", "zh-TW", "ko", "es", "it", "ne", "my", "be"];

function loadN3Data() {
  const window = {};
  const context = vm.createContext({ window, console });
  for (const file of [
    "n3-manual-data.js",
    "n3-data.js",
    "n3-manual-prompt-translations-fr.js",
    "n3-prompt-translations-i18n.js",
    "n3-generated-explanations-i18n.js"
  ]) vm.runInContext(fs.readFileSync(path.join(root, file), "utf8"), context, { filename: file });
  const engine = fs.readFileSync(path.join(root, "n3.js"), "utf8");
  const marker = "  const $=id=>document.getElementById(id);";
  const end = engine.indexOf(marker);
  assert.notEqual(end, -1, "N3 localization prelude exists");
  vm.runInContext(engine.slice(0, end) + "\n})();", context, { filename: "n3.js localization prelude" });
  return { questions: window.N3_QUIZ_DATA.questions, promptI18n: window.N3_PROMPT_TRANSLATIONS_I18N };
}

test("EXHAUSTIVE STRUCTURAL CHECK: every generated N3 question has a non-empty prompt translation in all 11 locales", () => {
  const loaded = loadN3Data();
  const questions = loaded.questions.filter(q => q.source === "new");
  assert.equal(questions.length, 293, "293 generated variants survive the source-level duplicate filter");
  const ids = new Set();
  for (const q of questions) {
    assert.ok(!ids.has(q.id), "duplicate generated ID: " + q.id);
    ids.add(q.id);
    assert.ok(q.promptTranslations, "missing promptTranslations: " + q.id);
    for (const locale of locales) {
      const value = q.promptTranslations[locale];
      assert.equal(typeof value, "string", q.id + " / " + locale);
      assert.ok(value.trim(), q.id + " / " + locale + " empty");
      assert.doesNotMatch(value, /\{[A-Za-z0-9_]+\}/, q.id + " / " + locale + " unresolved placeholder");
    }
    const match = q.id.match(/^n3-([1-8]|J)-new-(\d+)$/);
    assert.ok(match, "unrecognized generated ID: " + q.id);
    const sequence = Number(match[2]) - 1;
    assert.ok(sequence >= 0);
    assert.ok(sequence < (match[1] === "J" ? 93 : 45), "sequence exceeds the source block: " + q.id);
    const templateIndex = Math.floor(sequence / 3);
    const variant = sequence % 3;
    for (const locale of locales) {
      let expected;
      if (match[1] === "1") {
        expected = loaded.promptI18n.block1[templateIndex][locale];
        const replacement = loaded.promptI18n.replacements[String(templateIndex + 1)] || {};
        const localeIndex = locales.indexOf(locale);
        for (const key of Object.keys(replacement).filter(key => !/[23]$/.test(key))) {
          const variantKey = variant === 0 ? key : key + String(variant + 1);
          const values = replacement[variantKey] || replacement[key];
          const value = values?.[localeIndex] ?? values?.[0] ?? "";
          expected = expected.replaceAll("{" + key + "}", value);
        }
      } else {
        expected = loaded.promptI18n.blocks[match[1]][templateIndex][locale];
        const pair = loaded.promptI18n.variantAB?.[locale]?.[variant];
        if (match[1] === "4" && pair) expected = expected.replaceAll("A", pair[0]).replaceAll("B", pair[1]);
      }
      assert.equal(q.promptTranslations[locale], expected, q.id + " / " + locale + " maps to its exact source model and variant");
    }
  }
});

test("EXHAUSTIVE STRUCTURAL CHECK: all 107 manual N3 questions map to exactly one French prompt translation", () => {
  const questions = loadN3Data().questions.filter(q => q.source === "manual");
  const window = {};
  vm.runInNewContext(fs.readFileSync(path.join(root, "n3-manual-prompt-translations-fr.js"), "utf8"), { window });
  const map = window.N3_MANUAL_PROMPT_TRANSLATIONS_FR;
  assert.equal(questions.length, 107);
  assert.equal(Object.keys(map).length, 107);
  const ids = new Set(questions.map(q => q.id));
  assert.equal(ids.size, 107);
  for (const q of questions) {
    assert.ok(map[q.id], "missing manual prompt translation: " + q.id);
    assert.equal(q.promptTranslations.fr, map[q.id], q.id + " / fr mismatch");
    for (const locale of locales.filter(locale => locale !== "fr")) {
      assert.equal(q.promptTranslations[locale], undefined, q.id + " unexpectedly has " + locale + " prompt translation");
    }
  }
  for (const id of Object.keys(map)) assert.ok(ids.has(id), "orphan manual translation: " + id);
});


test("EXHAUSTIVE STRUCTURAL CHECK: all 200 N2 base questions map to all 11 translation arrays by their explicit translationIndex", () => {
  const window = {};
  const context = vm.createContext({ window, console });
  vm.runInContext(fs.readFileSync(path.join(root, "data.js"), "utf8"), context, { filename: "data.js" });
  vm.runInContext(fs.readFileSync(path.join(root, "question-translations.js"), "utf8"), context, { filename: "question-translations.js" });
  const questions = window.GRAMMAR_QUIZ_DATA.questions;
  const translations = window.N2_QUESTION_TRANSLATIONS;
  assert.equal(questions.length, 200);
  assert.equal(Object.keys(translations).length, 11);
  const indexes = new Set();
  for (const question of questions) {
    assert.ok(Number.isInteger(question.translationIndex), "missing translationIndex: " + question.id);
    assert.ok(question.translationIndex >= 0 && question.translationIndex < 200, "out-of-range translationIndex: " + question.id);
    assert.ok(!indexes.has(question.translationIndex), "duplicate translationIndex: " + question.translationIndex);
    indexes.add(question.translationIndex);
  }
  assert.equal(indexes.size, 200);
  for (const locale of locales) {
    assert.equal(translations[locale].length, 200, locale + " count");
    for (const question of questions) {
      const value = translations[locale][question.translationIndex];
      assert.equal(typeof value, "string", question.id + " / " + locale);
      assert.ok(value.trim(), question.id + " / " + locale + " empty");
    }
  }
});


test("REPRO KOT-006: vocabulary resolver suppresses an existing generic-hint definition", () => {
  const hint = "動作や体の動きを表す表現を選ぶ。";
  const term = "相手をにらむ";
  const marker = "const VOCABULARY_HINT_DEFINITIONS = ";
  const assignment = app.indexOf(marker);
  assert.notEqual(assignment, -1);
  const opening = app.indexOf("{", assignment);
  let depth = 0, quote = null, escaped = false;
  let end = -1;
  for (let i = opening; i < app.length; i++) {
    const c = app[i];
    if (quote) {
      if (escaped) escaped = false;
      else if (c === "\\\\") escaped = true;
      else if (c === quote) quote = null;
      continue;
    }
    if (c === '"' || c === "'") { quote = c; continue; }
    if (c === "{") depth++;
    else if (c === "}" && --depth === 0) { end = i + 1; break; }
  }
  assert.notEqual(end, -1);
  const hints = vm.runInNewContext("(" + app.slice(opening, end) + ")");
  assert.ok(hints[hint]?.fr, "the hint definition should exist in the source dictionary");
  assert.ok(!/["']相手をにらむ["']\\s*:/.test(app), "the identified term unexpectedly has a direct vocabulary entry");
  const fallback = "Définition non disponible pour cette entrée.";
  const sandbox = {
    state: { lang: "fr" },
    PANDA_VOCAB: {},
    VOCABULARY_HINT_DEFINITIONS: hints,
    VOCAB_DEFINITION_FALLBACK: { fr: fallback }
  };
  vm.runInNewContext(extractFunction("localizedVocabularyDefinition"), sandbox);
  assert.equal(sandbox.localizedVocabularyDefinition({ id: "w3d3_001", term, hint }), fallback);
});
