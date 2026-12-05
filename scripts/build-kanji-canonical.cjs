"use strict";

const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const { LOCALES, validateQuestionCollection } = require("./kotoba-question-validator.cjs");

const ROOT = path.resolve(__dirname, "..");
const OUTPUT = path.join(ROOT, "data", "kotoba-kanji.v1.json");
const SOURCE_FILES = Object.freeze([
  "kanji-study-data.js",
  "kanji-study-data-1-90.js",
  "kanji-study-data-91-190.js",
  "kanji-study-data-191-250.js"
]);
const EXPECTED = Object.freeze({ total: 773, step1: 35, step2: 738, translated: 1 });

function hash64(value) {
  let hash = 14695981039346656037n;
  const mask = (1n << 64n) - 1n;
  for (let index = 0; index < value.length; index++) {
    hash ^= BigInt(value.charCodeAt(index));
    hash = (hash * 1099511628211n) & mask;
  }
  return hash.toString(16).padStart(16, "0");
}

function loadLegacyRows() {
  const context = { window: { KANJI_STUDY_DATA: [] } };
  const rows = [];
  for (const sourceFile of SOURCE_FILES) {
    const source = fs.readFileSync(path.join(ROOT, sourceFile), "utf8");
    const previousLength = context.window.KANJI_STUDY_DATA.length;
    vm.runInNewContext(source, context, { filename: sourceFile, timeout: 10000 });
    const added = context.window.KANJI_STUDY_DATA.slice(previousLength);
    for (const row of added) rows.push({ ...row, sourceFile });
  }
  return rows;
}

function buildKanjiCanonical(rows = loadLegacyRows()) {
  if (!Array.isArray(rows) || rows.length !== EXPECTED.total) {
    throw new Error("Unexpected kanji inventory: expected exactly 773 rows");
  }
  const seen = new Set();
  const records = rows.map(row => {
    for (const field of ["kanji", "word", "reading", "example", "sourceFile"]) {
      if (typeof row[field] !== "string" || !row[field].trim()) {
        throw new Error("Missing " + field + " in kanji source row");
      }
    }
    if (![1, 2].includes(row.step) || !Number.isInteger(row.number) ||
        row.number < 1 || row.number > (row.step === 1 ? 11 : 250)) {
      throw new Error("Invalid step/number metadata for " + row.word);
    }
    const signature = JSON.stringify([row.step, row.number, row.kanji, row.word, row.reading, row.example]);
    if (seen.has(signature)) throw new Error("Exact duplicate kanji source row: " + row.word);
    seen.add(signature);
    const hash = hash64(signature);
    const translations = {};
    for (const [locale, example] of Object.entries(row.translations || {})) {
      if (!LOCALES.includes(locale)) throw new Error("Unsupported kanji translation locale: " + locale);
      if (typeof example !== "string" || !example.trim()) continue;
      translations[locale] = {
        explanation: example,
        status: "needs_review",
        provenance: {
          source: row.sourceFile + " legacy translations map",
          notes: "Imported as the localized example sentence; not linguistically verified against the Japanese source."
        }
      };
    }
    return {
      schemaVersion: 1,
      id: "kanji-step" + row.step + "-n" + row.number + "-" + hash,
      module: "漢字",
      category: "漢字",
      chapter: row.step === 1 ? "step-1" : "step-2-" +
        (Math.floor((row.number - 1) / 50) * 50 + 1) + "-" +
        Math.min(250, Math.ceil(row.number / 50) * 50),
      kind: "flashcard",
      source: { language: "ja", prompt: row.word, explanation: row.example },
      choices: [],
      answer: { text: row.word },
      status: "draft",
      provenance: {
        sourceFile: row.sourceFile,
        sourceId: "legacy-" + hash,
        notes: "Imported from the legacy kanji study row; the row identity is content-derived, not array-position-derived."
      },
      translations,
      kanji: row.kanji,
      word: row.word,
      reading: row.reading,
      step: row.step,
      number: row.number
    };
  });
  const step1 = records.filter(record => record.step === 1).length;
  const step2 = records.filter(record => record.step === 2).length;
  const translated = records.filter(record => Object.keys(record.translations).length > 0).length;
  if (step1 !== EXPECTED.step1 || step2 !== EXPECTED.step2 || translated !== EXPECTED.translated) {
    throw new Error("Kanji inventory/translation coverage does not match the audited baseline");
  }
  const errors = validateQuestionCollection(records);
  if (errors.length) throw new Error("Canonical kanji validation failed: " + JSON.stringify(errors.slice(0, 10)));
  return records;
}

function serialize(records) {
  return JSON.stringify(records, null, 2) + "\n";
}

function writeOrCheck(mode) {
  const generated = serialize(buildKanjiCanonical());
  if (mode === "--write") {
    fs.mkdirSync(path.dirname(OUTPUT), { recursive: true });
    fs.writeFileSync(OUTPUT, generated, "utf8");
    process.stdout.write("Wrote data/kotoba-kanji.v1.json\n");
    return;
  }
  const current = fs.readFileSync(OUTPUT, "utf8");
  if (current !== generated) {
    process.stderr.write("Canonical kanji data is stale. Run: node scripts/build-kanji-canonical.cjs --write\n");
    process.exitCode = 1;
    return;
  }
  process.stdout.write("Canonical kanji data matches the legacy runtime sources.\n");
}

if (require.main === module) {
  const mode = process.argv[2] || "--check";
  if (mode !== "--write" && mode !== "--check") throw new Error("Use --write or --check");
  writeOrCheck(mode);
}

module.exports = { EXPECTED, SOURCE_FILES, hash64, loadLegacyRows, buildKanjiCanonical, serialize };
