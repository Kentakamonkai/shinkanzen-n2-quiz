"use strict";

const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const { adaptLegacyCollection } = require("./kotoba-question-adapter.cjs");
const { LOCALES, validateQuestionCollection } = require("./kotoba-question-validator.cjs");

const ROOT = path.resolve(__dirname, "..");
const OUTPUT = path.join(ROOT, "data", "kotoba-n2-extra.v1.json");
const EXPECTED_TOTAL = 240;
const EXPECTED_PER_CHAPTER = 30;
const CORRECTED_IDS = Object.freeze([
  "n2-extra-04-094",
  "n2-extra-04-120",
  "n2-extra-07-197",
  "n2-extra-02-032",
  "n2-extra-02-033",
  "n2-extra-02-034",
  "n2-extra-02-035",
  "n2-extra-08-235",
  "n2-extra-08-236",
  "n2-extra-08-238",
  "n2-extra-08-240"
]);

function runBrowserSource(context, fileName) {
  const source = fs.readFileSync(path.join(ROOT, fileName), "utf8");
  vm.runInNewContext(source, context, { filename: fileName, timeout: 10000 });
}

function loadN2ExtraRuntimeQuestions() {
  const context = { window: {} };
  runBrowserSource(context, "data.js");
  runBrowserSource(context, "n2-extra-questions.js");
  runBrowserSource(context, "question-translations.js");
  runBrowserSource(context, "n2-extra-question-corrections.js");

  const questions = context.window.GRAMMAR_QUIZ_DATA?.questions;
  if (!Array.isArray(questions)) throw new Error("Runtime did not expose the N2 question collection");
  return questions.filter(question => String(question.id || "").startsWith("n2-extra-"));
}

function buildN2ExtraCanonical(questions = loadN2ExtraRuntimeQuestions()) {
  if (!Array.isArray(questions) || questions.length !== EXPECTED_TOTAL) {
    throw new Error("Expected exactly 240 N2 extra questions");
  }
  const records = adaptLegacyCollection(questions, {
    module: "文法N2",
    sourceFile: "n2-extra-questions.js"
  });
  const errors = validateQuestionCollection(records);
  if (errors.length) throw new Error("Canonical N2 extra validation failed: " + errors.join("; "));

  const chapterCounts = new Map();
  for (const record of records) {
    chapterCounts.set(record.chapter, (chapterCounts.get(record.chapter) || 0) + 1);
    const locales = Object.keys(record.translations).sort();
    if (locales.length !== LOCALES.length || LOCALES.some(locale => !locales.includes(locale))) {
      throw new Error("N2 extra locale coverage mismatch for " + record.id);
    }
    for (const locale of LOCALES) {
      const translation = record.translations[locale];
      if (!translation?.prompt || translation.status !== "needs_review") {
        throw new Error("Missing or improperly reviewed prompt translation: " + record.id + "/" + locale);
      }
    }
  }
  for (let chapter = 1; chapter <= 8; chapter++) {
    if (chapterCounts.get(chapter) !== EXPECTED_PER_CHAPTER) {
      throw new Error("Expected 30 N2 extra questions in chapter " + chapter);
    }
  }

  const ids = new Set(records.map(record => record.id));
  if (ids.size !== EXPECTED_TOTAL) throw new Error("N2 extra canonical IDs are not unique");
  for (const id of CORRECTED_IDS) {
    if (!ids.has(id)) throw new Error("Corrected historical ID is missing: " + id);
  }
  return records;
}

function serialize(records) {
  return JSON.stringify(records, null, 2) + "\n";
}

function writeOrCheck(mode) {
  const generated = serialize(buildN2ExtraCanonical());
  if (mode === "--write") {
    fs.mkdirSync(path.dirname(OUTPUT), { recursive: true });
    fs.writeFileSync(OUTPUT, generated, "utf8");
    process.stdout.write("Wrote data/kotoba-n2-extra.v1.json\n");
    return;
  }
  const current = fs.readFileSync(OUTPUT, "utf8");
  if (current !== generated) {
    process.stderr.write("Canonical N2 extra data is stale. Run: node scripts/build-n2-extra-canonical.cjs --write\n");
    process.exitCode = 1;
    return;
  }
  process.stdout.write("Canonical N2 extra data matches the corrected runtime source bank.\n");
}

if (require.main === module) {
  const mode = process.argv[2] || "--check";
  if (mode !== "--write" && mode !== "--check") throw new Error("Use --write or --check");
  writeOrCheck(mode);
}

module.exports = {
  EXPECTED_TOTAL,
  EXPECTED_PER_CHAPTER,
  CORRECTED_IDS,
  loadN2ExtraRuntimeQuestions,
  buildN2ExtraCanonical,
  serialize
};
