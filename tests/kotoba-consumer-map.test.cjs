"use strict";

const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { test } = require("node:test");

const root = path.resolve(__dirname, "..");
const read = file => fs.readFileSync(path.join(root, file), "utf8");
const html = read("index.html");

function scriptPosition(file) {
  const position = html.indexOf('src="' + file);
  assert.notEqual(position, -1, "Expected script in index.html: " + file);
  return position;
}

test("canonical runtime APIs are loaded without eagerly loading canonical banks", () => {
  assert.ok(scriptPosition("scripts/kotoba-canonical-runtime.js") > scriptPosition("exam-calendar.js"));
  assert.ok(scriptPosition("scripts/kotoba-canonical-legacy-adapter.js") > scriptPosition("scripts/kotoba-canonical-runtime.js"));
  assert.ok(scriptPosition("scripts/kotoba-canonical-browser-bootstrap.js") > scriptPosition("scripts/kotoba-canonical-legacy-adapter.js"));
  assert.ok(scriptPosition("scripts/kotoba-main-consumer-adapter.js") > scriptPosition("scripts/kotoba-canonical-browser-bootstrap.js"));
  assert.ok(scriptPosition("scripts/kotoba-kanji-study-adapter.js") > scriptPosition("scripts/kotoba-canonical-browser-bootstrap.js"));
  assert.ok(scriptPosition("scripts/kotoba-theme-betsu-adapter.js") > scriptPosition("scripts/kotoba-canonical-browser-bootstrap.js"));
  assert.ok(scriptPosition("scripts/kotoba-random-all-adapter.js") > scriptPosition("scripts/kotoba-canonical-browser-bootstrap.js"));
  assert.ok(scriptPosition("scripts/kotoba-theme-betsu-adapter.js") > scriptPosition("theme-betsu.js"));
  assert.ok(scriptPosition("scripts/kotoba-kanji-study-adapter.js") > scriptPosition("kanji-study.js"));
  assert.ok(scriptPosition("app.js") < scriptPosition("scripts/kotoba-main-consumer-adapter.js"));
  assert.equal(html.includes("data/kotoba-"), false, "canonical JSON files are not loaded as script tags");

  const runtime = read("scripts/kotoba-canonical-runtime.js");
  const adapter = read("scripts/kotoba-canonical-legacy-adapter.js");
  const mainConsumer = read("scripts/kotoba-main-consumer-adapter.js");
  const kanjiConsumer = read("scripts/kotoba-kanji-study-adapter.js");
  const themeConsumer = read("scripts/kotoba-theme-betsu-adapter.js");
  const randomAllConsumer = read("scripts/kotoba-random-all-adapter.js");
  assert.match(runtime, /function loadCanonicalBanks/);
  assert.match(runtime, /function indexCanonicalBanks/);
  assert.match(adapter, /function createLegacyQuestionAdapter/);
  assert.match(mainConsumer, /function createMainConsumerAdapter/);
  assert.match(mainConsumer, /translationIndex/);
  assert.match(mainConsumer, /n2-extra-/);
  assert.match(kanjiConsumer, /function createKanjiStudyAdapter/);
  assert.match(kanjiConsumer, /function hash64/);
  assert.match(kanjiConsumer, /provenance.sourceId/);
  assert.match(themeConsumer, /function createThemeBetsuAdapter/);
  assert.match(themeConsumer, /provenance.sourceId/);
  assert.match(randomAllConsumer, /function createRandomAllAdapter/);
  assert.match(randomAllConsumer, /_canonicalSourceId/);
});
test("legacy data and consumers load in their required order", () => {
  assert.ok(scriptPosition("data.js") < scriptPosition("n2-extra-questions.js"));
  assert.ok(scriptPosition("n2-extra-questions.js") < scriptPosition("app.js"));
  assert.ok(scriptPosition("question-translations.js") < scriptPosition("app.js"));
  assert.ok(scriptPosition("n3-data.js") < scriptPosition("app.js"));
  assert.ok(scriptPosition("app.js") < scriptPosition("n3.js"));
  assert.ok(scriptPosition("kanji-study-data.js") < scriptPosition("kanji-study.js"));
  assert.ok(scriptPosition("vocabulary-definitions-i18n.js") < scriptPosition("vocabulary-bridge.js"));
  assert.ok(scriptPosition("theme-betsu-data.js") < scriptPosition("theme-betsu.js"));
  assert.ok(scriptPosition("random-all-quiz.js") > scriptPosition("theme-betsu.js"));
});

test("shared app runtime owns quiz sessions, restoration and generic feedback", () => {
  const app = read("app.js");
  for (const signature of [
    "function sessionQuizBank(session)",
    "function sessionSnapshot(session)",
    "function createSmartReviewBank()",
    "function startSelectedMode(mode)",
    "function startSession(",
    "function resumeSession(",
    "function viewSessionResults(",
    "function canonicalQuestionTranslation(",
    "function localizedTranslation(",
    "function questionExplanation("
  ]) assert.ok(app.includes(signature), "Missing app consumer: " + signature);

  assert.match(app, /randomAllQuestionBank/);
  assert.match(app, /smartQuestionBank/);
  assert.match(app, /bossQuestionBank/);
  assert.match(app, /translationIndex/);
});

test("standalone and mixed-bank consumers remain separately identified", () => {
  const n2 = read("n2.js");
  assert.match(n2, /window\.GRAMMAR_QUIZ_DATA/);
  assert.match(n2, /startSession\("classic"/);

  const n3 = read("n3.js");
  assert.match(n3, /window\.N3_QUIZ_DATA/);
  assert.match(n3, /promptTranslations/);
  assert.match(n3, /localStorage/);
  assert.match(n3, /function resumeSession\(/);

  const vocabulary = read("vocabulary-bridge.js");
  assert.match(vocabulary, /window\.VOCABULARY_QUIZ_DATA/);
  assert.match(vocabulary, /startSession\("classic"/);

  const theme = read("theme-betsu.js");
  assert.match(theme, /function buildThemeQuestionPool\(/);
  assert.match(theme, /function persistThemeSession\(/);
  assert.match(theme, /sentenceTranslationForFeedback/);
  assert.match(theme, /_canonicalSourceId/);
  assert.match(theme, /ensureThemeCanonicalAdapter/);

  const kanji = read("kanji-study.js");
  assert.match(kanji, /window\.KANJI_STUDY_DATA/);
  assert.match(kanji, /kanji-study-progress-v1/);
  assert.match(kanji, /function legacyKey\(/);

  const mixed = read("random-all-quiz.js");
  for (const source of [
    "GRAMMAR_QUIZ_DATA",
    "N3_QUIZ_DATA",
    "VOCABULARY_QUIZ_DATA",
    "THEME_BETSU_DATA",
    "KANJI_STUDY_DATA"
  ]) assert.ok(mixed.includes(source), "Random-all source missing: " + source);

  const collective = read("collective-sync.js");
  assert.match(collective, /function questionKey\(/);
  assert.match(collective, /themeKanji/);
});
