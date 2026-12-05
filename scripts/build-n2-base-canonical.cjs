"use strict";

const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const ROOT = path.resolve(__dirname, "..");
const LOCALES = Object.freeze(["fr", "en", "vi", "zh-CN", "zh-TW", "ko", "es", "it", "ne", "my", "be"]);
const OUTPUT = path.join(ROOT, "data", "kotoba-n2-base.v1.json");

function loadBrowserGlobal(fileName, globalName) {
  const context = { window: {} };
  const source = fs.readFileSync(path.join(ROOT, fileName), "utf8");
  vm.runInNewContext(source, context, { filename: fileName, timeout: 5000 });
  return context.window[globalName];
}

function loadLegacySources() {
  return {
    questions: loadBrowserGlobal("data.js", "GRAMMAR_QUIZ_DATA").questions,
    translations: loadBrowserGlobal("question-translations.js", "N2_QUESTION_TRANSLATIONS")
  };
}

function buildN2BaseCanonical(questions, translationBank) {
  if (!Array.isArray(questions) || questions.length !== 200) {
    throw new Error("Expected exactly 200 N2 base questions");
  }
  if (!translationBank || typeof translationBank !== "object") {
    throw new TypeError("N2 translation bank must be a locale-keyed object");
  }
  const seen = new Set();
  const locales = Object.keys(translationBank).sort();
  if (locales.length !== LOCALES.length || LOCALES.some(locale => !locales.includes(locale))) {
    throw new Error("N2 base must contain exactly the 11 supported locales");
  }

  return questions.map((question, sourcePosition) => {
    const translationIndex = question.translationIndex;
    if (!Number.isInteger(translationIndex) || translationIndex < 0 || translationIndex >= 200 || seen.has(translationIndex)) {
      throw new Error("Invalid or duplicate translationIndex at source position " + sourcePosition);
    }
    seen.add(translationIndex);
    if (typeof question.prompt !== "string" || !question.prompt.trim()) {
      throw new Error("Missing Japanese prompt at translationIndex " + translationIndex);
    }
    if (!Array.isArray(question.choices) || question.choices.length < 2 ||
        question.choices.some(choice => typeof choice !== "string" || !choice.trim())) {
      throw new Error("Invalid choices at translationIndex " + translationIndex);
    }
    if (!Number.isInteger(question.answer) || question.answer < 0 || question.answer >= question.choices.length) {
      throw new Error("Invalid answer index at translationIndex " + translationIndex);
    }

    const id = "n2-base-" + String(translationIndex + 1).padStart(3, "0");
    const choices = question.choices.map((text, index) => ({
      id: id + ":choice:" + String(index + 1).padStart(2, "0"),
      text
    }));
    const translations = {};
    for (const locale of LOCALES) {
      const values = translationBank[locale];
      if (!Array.isArray(values) || values.length !== 200 ||
          typeof values[translationIndex] !== "string" || !values[translationIndex].trim()) {
        throw new Error("Missing or malformed " + locale + " translation at index " + translationIndex);
      }
      translations[locale] = {
        prompt: values[translationIndex],
        status: "needs_review",
        provenance: {
          source: "question-translations.js",
          notes: "Imported by explicit legacy translationIndex. Linguistic accuracy has not yet been reviewed."
        }
      };
    }

    return {
      schemaVersion: 1,
      id,
      module: "文法N2",
      category: String(question.grammar || ""),
      chapter: question.ch,
      kind: "choice",
      source: { language: "ja", prompt: question.prompt },
      choices,
      answer: { choiceId: choices[question.answer].id },
      status: "draft",
      provenance: {
        sourceFile: "data.js",
        sourceId: "translationIndex:" + translationIndex,
        notes: "Stable canonical ID frozen from the audited legacy translationIndex; not derived at runtime."
      },
      translations
    };
  });
}

function serialize(records) {
  return JSON.stringify(records, null, 2) + "\n";
}

function writeOrCheck(mode) {
  const sources = loadLegacySources();
  const generated = serialize(buildN2BaseCanonical(sources.questions, sources.translations));
  if (mode === "--write") {
    fs.mkdirSync(path.dirname(OUTPUT), { recursive: true });
    fs.writeFileSync(OUTPUT, generated, "utf8");
    process.stdout.write("Wrote " + path.relative(ROOT, OUTPUT) + "\n");
    return;
  }
  const current = fs.readFileSync(OUTPUT, "utf8");
  if (current !== generated) {
    process.stderr.write("Canonical N2 base data is stale. Run: node scripts/build-n2-base-canonical.cjs --write\n");
    process.exitCode = 1;
    return;
  }
  process.stdout.write("Canonical N2 base data matches the legacy source banks.\n");
}

if (require.main === module) {
  const mode = process.argv[2] || "--check";
  if (mode !== "--write" && mode !== "--check") throw new Error("Use --write or --check");
  writeOrCheck(mode);
}

module.exports = { LOCALES, loadLegacySources, buildN2BaseCanonical, serialize };
