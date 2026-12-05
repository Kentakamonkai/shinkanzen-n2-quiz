"use strict";

const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const { adaptLegacyQuestion } = require("./kotoba-question-adapter.cjs");
const { LOCALES, validateQuestionCollection } = require("./kotoba-question-validator.cjs");

const ROOT = path.resolve(__dirname, "..");
const OUTPUT = path.join(ROOT, "data", "kotoba-n3.v1.json");
const EXPECTED = Object.freeze({ total: 400, generated: 293, manual: 107 });

function runBrowserSource(context, fileName) {
  const source = fs.readFileSync(path.join(ROOT, fileName), "utf8");
  vm.runInNewContext(source, context, { filename: fileName, timeout: 10000 });
}

function loadN3RuntimeQuestions() {
  const context = { window: {} };
  runBrowserSource(context, "n3-manual-data.js");
  runBrowserSource(context, "n3-data.js");
  runBrowserSource(context, "n3-manual-prompt-translations-fr.js");
  runBrowserSource(context, "n3-prompt-translations-i18n.js");
  runBrowserSource(context, "n3-generated-explanations-i18n.js");

  const runtimeSource = fs.readFileSync(path.join(ROOT, "n3.js"), "utf8");
  const boundary = runtimeSource.indexOf("  const $=id=>document.getElementById(id);");
  if (boundary < 0) throw new Error("Could not locate the N3 translation-bootstrap boundary");
  vm.runInNewContext(runtimeSource.slice(0, boundary) + "})();", context, {
    filename: "n3.js#translation-bootstrap",
    timeout: 10000
  });

  const questions = context.window.N3_QUIZ_DATA?.questions;
  if (!Array.isArray(questions)) throw new Error("N3 runtime did not expose a question collection");
  return questions;
}

function buildN3Canonical(questions = loadN3RuntimeQuestions()) {
  if (!Array.isArray(questions)) throw new TypeError("N3 questions must be an array");
  const generated = questions.filter(question => question.source === "new");
  const manual = questions.filter(question => question.source === "manual");
  if (questions.length !== EXPECTED.total ||
      generated.length !== EXPECTED.generated ||
      manual.length !== EXPECTED.manual) {
    throw new Error("Unexpected N3 question inventory: expected 293 generated + 107 manual = 400");
  }

  const records = questions.map(question => adaptLegacyQuestion(question, {
    module: "文法N3",
    sourceFile: question.source === "manual" ? "n3-manual-data.js" : "n3-data.js"
  }));
  const errors = validateQuestionCollection(records);
  if (errors.length) throw new Error("Canonical N3 validation failed: " + errors.join("; "));

  const ids = new Set(records.map(record => record.id));
  if (ids.size !== EXPECTED.total) throw new Error("N3 canonical IDs are not unique");

  for (const question of records) {
    const isManual = question.id.startsWith("n3-manual-");
    for (const locale of LOCALES) {
      const translation = question.translations[locale];
      if (translation && translation.status !== "needs_review") {
        throw new Error("Imported N3 translation must remain needs_review: " + question.id + "/" + locale);
      }
      if (!isManual && !translation?.prompt) {
        throw new Error("Generated N3 prompt translation missing: " + question.id + "/" + locale);
      }
      if (isManual && locale !== "fr" && translation?.prompt) {
        throw new Error("Manual N3 prompt must remain French-only: " + question.id + "/" + locale);
      }
    }
  }
  return records;
}

function serialize(records) {
  return JSON.stringify(records, null, 2) + "\n";
}

function writeOrCheck(mode) {
  const generated = serialize(buildN3Canonical());
  if (mode === "--write") {
    fs.mkdirSync(path.dirname(OUTPUT), { recursive: true });
    fs.writeFileSync(OUTPUT, generated, "utf8");
    process.stdout.write("Wrote data/kotoba-n3.v1.json\n");
    return;
  }
  const current = fs.readFileSync(OUTPUT, "utf8");
  if (current !== generated) {
    process.stderr.write("Canonical N3 data is stale. Run: node scripts/build-n3-canonical.cjs --write\n");
    process.exitCode = 1;
    return;
  }
  process.stdout.write("Canonical N3 data matches the legacy runtime sources.\n");
}

if (require.main === module) {
  const mode = process.argv[2] || "--check";
  if (mode !== "--write" && mode !== "--check") throw new Error("Use --write or --check");
  writeOrCheck(mode);
}

module.exports = { EXPECTED, loadN3RuntimeQuestions, buildN3Canonical, serialize };
