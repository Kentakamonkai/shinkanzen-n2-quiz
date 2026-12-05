"use strict";

const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const { LOCALES, validateQuestionCollection } = require("./kotoba-question-validator.cjs");

const ROOT = path.resolve(__dirname, "..");
const OUTPUT = path.join(ROOT, "data", "kotoba-vocabulary.v1.json");
const EXPECTED = Object.freeze({ total: 606, translated: 604 });
const SOURCE_FILES = Object.freeze([
  "vocabulary.js",
  "vocabulary-day2.js",
  "vocabulary-day3.js",
  "vocabulary-day4.js",
  "vocabulary-day5.js",
  "vocabulary-day6.js",
  ...Array.from({ length: 6 }, (_, index) => "vocabulary-week2-day" + (index + 1) + ".js"),
  ...Array.from({ length: 6 }, (_, index) => "vocabulary-week3-day" + (index + 1) + ".js")
]);
const GENERIC_HINT = /文脈に合う性格・人物の特徴|文脈に合う様子・状態|動作や体の動き|気持ちや態度|人との関係や態度|体調や健康に関する表現/;

function extractObject(source, marker, occurrence = "first") {
  let markerIndex = occurrence === "last" ? source.lastIndexOf(marker) : source.indexOf(marker);
  if (markerIndex < 0) throw new Error("Could not find " + marker);
  const start = source.indexOf("{", markerIndex);
  if (start < 0) throw new Error("Could not find object after " + marker);
  let depth = 0;
  let quote = null;
  let escaped = false;
  for (let index = start; index < source.length; index++) {
    const character = source[index];
    if (quote) {
      if (escaped) escaped = false;
      else if (character === "\\") escaped = true;
      else if (character === quote) quote = null;
      continue;
    }
    if (character === '"' || character === "'") {
      quote = character;
      continue;
    }
    if (character === "{") depth++;
    else if (character === "}" && --depth === 0) return source.slice(start, index + 1);
  }
  throw new Error("Unclosed object after " + marker);
}

function evaluateObject(source, marker, occurrence) {
  return vm.runInNewContext("(" + extractObject(source, marker, occurrence) + ")", {}, { timeout: 10000 });
}

function loadLegacyDictionaries() {
  const appSource = fs.readFileSync(path.join(ROOT, "app.js"), "utf8");
  const panda = evaluateObject(appSource, "const PANDA_VOCAB");
  const hints = evaluateObject(appSource, "const VOCABULARY_HINT_DEFINITIONS");
  const context = { PANDA_VOCAB: panda, window: {} };

  for (const fileName of ["vocabulary-definitions.js", "vocabulary-definitions-i18n.js"]) {
    vm.runInNewContext(fs.readFileSync(path.join(ROOT, fileName), "utf8"), context, {
      filename: fileName,
      timeout: 10000
    });
  }

  const latestEnglishAndBelarusian = evaluateObject(appSource, 'Object.entries({"始業"', "last");
  for (const [term, values] of Object.entries(latestEnglishAndBelarusian)) {
    if (panda[term]) {
      panda[term].meaning.en = values[0];
      panda[term].meaning.be = values[1];
    }
  }
  return { panda, hints };
}

function loadLegacyQuestions() {
  const context = { window: { VOCABULARY_QUIZ_DATA: { questions: [] } } };
  for (const fileName of SOURCE_FILES) {
    const source = fs.readFileSync(path.join(ROOT, fileName), "utf8");
    vm.runInNewContext(source, context, { filename: fileName, timeout: 10000 });
  }
  const questions = context.window.VOCABULARY_QUIZ_DATA?.questions;
  if (!Array.isArray(questions)) throw new Error("Vocabulary runtime did not expose a question collection");
  const sourceByDay = new Map();
  SOURCE_FILES.forEach(fileName => {
    const match = fileName.match(/vocabulary(?:-week([23])-day([1-6])|-day([2-6]))?\.js$/);
    const week = match?.[1] ? Number(match[1]) : fileName.includes("week3") ? 3 : fileName.includes("week2") ? 2 : 1;
    const day = match?.[2] ? Number(match[2]) : match?.[3] ? Number(match[3]) : 1;
    sourceByDay.set(week + "-" + day, fileName);
  });
  return Array.from(questions, question => ({
    ...question,
    _sourceFile: sourceByDay.get(question.week + "-" + question.day)
  }));
}

function resolveDefinition(question, locale, dictionaries) {
  const aliases = String(question.term || "").split(/[／/｜]/).map(value => value.trim()).filter(Boolean);
  const entry = aliases.map(alias => dictionaries.panda[alias]).find(Boolean) || null;
  if (entry?.meaning?.[locale]) {
    return { definition: entry.meaning[locale], source: "PANDA_VOCAB term lookup" };
  }
  const hint = String(question.hint || "");
  if (!GENERIC_HINT.test(hint)) {
    const definition = dictionaries.hints[hint]?.[locale];
    if (definition) return { definition, source: "VOCABULARY_HINT_DEFINITIONS hint lookup" };
  }
  return null;
}

function buildVocabularyCanonical(questions = loadLegacyQuestions(), dictionaries = loadLegacyDictionaries()) {
  if (!Array.isArray(questions) || questions.length !== EXPECTED.total) {
    throw new Error("Unexpected vocabulary inventory: expected exactly 606 questions");
  }
  const seenSourceIds = new Set();
  const records = Array.from(questions, question => {
    if (!question.id || seenSourceIds.has(question.id)) throw new Error("Missing or duplicate vocabulary source ID: " + question.id);
    seenSourceIds.add(question.id);
    if (!Number.isInteger(question.week) || question.week < 1 || question.week > 3 ||
        !Number.isInteger(question.day) || question.day < 1 || question.day > 6) {
      throw new Error("Invalid week/day metadata for " + question.id);
    }
    if (!Array.isArray(question.choices) || !Number.isInteger(question.answer) ||
        question.answer < 0 || question.answer >= question.choices.length) {
      throw new Error("Invalid choices or answer index for " + question.id);
    }
    const id = question.id.toLowerCase();
    const choices = question.choices.map((text, index) => ({
      id: id + ":choice:" + String(index + 1).padStart(2, "0"),
      text
    }));
    const translations = {};
    for (const locale of LOCALES) {
      const resolved = resolveDefinition(question, locale, dictionaries);
      if (resolved) {
        translations[locale] = {
          definition: resolved.definition,
          status: "needs_review",
          provenance: {
            source: resolved.source,
            notes: "Imported from the legacy vocabulary definition resolver; not linguistically verified against the Japanese question."
          }
        };
      }
    }
    return {
      schemaVersion: 1,
      id,
      module: "語彙",
      category: "語彙",
      chapter: "week-" + question.week + "-day-" + question.day,
      term: question.term,
      week: question.week,
      day: question.day,
      kind: "choice",
      source: { language: "ja", prompt: question.prompt },
      choices,
      answer: { choiceId: choices[question.answer].id },
      explanationSource: question.hint,
      status: "draft",
      provenance: {
        sourceFile: question._sourceFile || "legacy vocabulary source",
        sourceId: question.id,
        notes: "Imported from the legacy vocabulary quiz bank; localized definitions remain needs_review."
      },
      translations
    };
  });

  const errors = validateQuestionCollection(records);
  if (errors.length) throw new Error("Canonical vocabulary validation failed: " + JSON.stringify(errors.slice(0, 10)));
  if (records.filter(record => record.provenance.sourceFile === "vocabulary.js").length !== 37) {
    throw new Error("Unexpected first-day vocabulary source count");
  }
  for (const locale of LOCALES) {
    const translated = records.filter(record => record.translations[locale]?.definition).length;
    if (translated !== EXPECTED.translated) {
      throw new Error("Expected 604 vocabulary definitions for " + locale + ", received " + translated);
    }
  }
  const missingIds = records.filter(record => Object.keys(record.translations).length === 0).map(record => record.id);
  if (missingIds.join(",") !== "w3d3_001,w3d4_006") {
    throw new Error("Unexpected missing vocabulary definitions: " + missingIds.join(","));
  }
  return records;
}

function serialize(records) {
  return JSON.stringify(records, null, 2) + "\n";
}

function writeOrCheck(mode) {
  const generated = serialize(buildVocabularyCanonical());
  if (mode === "--write") {
    fs.mkdirSync(path.dirname(OUTPUT), { recursive: true });
    fs.writeFileSync(OUTPUT, generated, "utf8");
    process.stdout.write("Wrote data/kotoba-vocabulary.v1.json\n");
    return;
  }
  const current = fs.readFileSync(OUTPUT, "utf8");
  if (current !== generated) {
    process.stderr.write("Canonical vocabulary data is stale. Run: node scripts/build-vocabulary-canonical.cjs --write\n");
    process.exitCode = 1;
    return;
  }
  process.stdout.write("Canonical vocabulary data matches the legacy runtime sources.\n");
}

if (require.main === module) {
  const mode = process.argv[2] || "--check";
  if (mode !== "--write" && mode !== "--check") throw new Error("Use --write or --check");
  writeOrCheck(mode);
}

module.exports = {
  EXPECTED,
  SOURCE_FILES,
  loadLegacyDictionaries,
  loadLegacyQuestions,
  resolveDefinition,
  buildVocabularyCanonical,
  serialize
};
