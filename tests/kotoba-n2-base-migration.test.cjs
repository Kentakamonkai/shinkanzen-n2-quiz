"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { validateQuestionCollection } = require("../scripts/kotoba-question-validator.cjs");
const { LOCALES, loadLegacySources, buildN2BaseCanonical, serialize } = require("../scripts/build-n2-base-canonical.cjs");

const artifactPath = path.join(__dirname, "..", "data", "kotoba-n2-base.v1.json");
const sources = loadLegacySources();
const records = buildN2BaseCanonical(sources.questions, sources.translations);

test("N2 base canonical artifact contains 200 stable question IDs", () => {
  assert.equal(records.length, 200);
  assert.equal(records[0].id, "n2-base-001");
  assert.equal(records[199].id, "n2-base-200");
  assert.equal(new Set(records.map(record => record.id)).size, 200);
});

test("all 11 locales preserve the exact legacy translationIndex association", () => {
  assert.deepEqual(Object.keys(sources.translations).sort(), [...LOCALES].sort());
  for (const record of records) {
    const index = Number(record.provenance.sourceId.split(":")[1]);
    for (const locale of LOCALES) {
      assert.equal(record.translations[locale].prompt, sources.translations[locale][index], record.id + " / " + locale);
      assert.equal(record.translations[locale].status, "needs_review");
    }
  }
});

test("answer references stable choice IDs and all records satisfy the canonical validator", () => {
  for (const record of records) {
    assert.ok(record.choices.some(choice => choice.id === record.answer.choiceId), record.id);
  }
  assert.deepEqual(validateQuestionCollection(records), []);
});

test("committed canonical artifact is reproducible from source banks", () => {
  const committed = fs.readFileSync(artifactPath, "utf8");
  assert.equal(committed, serialize(records));
});

test("migration rejects duplicate or missing legacy translation indexes", () => {
  const duplicate = sources.questions.map(question => ({ ...question }));
  duplicate[1].translationIndex = duplicate[0].translationIndex;
  assert.throws(() => buildN2BaseCanonical(duplicate, sources.translations), /Invalid or duplicate translationIndex/);
  const missingLocale = { ...sources.translations, fr: sources.translations.fr.slice(0, 199) };
  assert.throws(() => buildN2BaseCanonical(sources.questions, missingLocale), /Missing or malformed fr translation/);
});

test("migration rejects invalid answer references and missing Japanese prompts", () => {
  const invalidAnswer = sources.questions.map(question => ({ ...question }));
  invalidAnswer[0].answer = 99;
  assert.throws(() => buildN2BaseCanonical(invalidAnswer, sources.translations), /Invalid answer index/);
  const missingPrompt = sources.questions.map(question => ({ ...question }));
  missingPrompt[0].prompt = "";
  assert.throws(() => buildN2BaseCanonical(missingPrompt, sources.translations), /Missing Japanese prompt/);
});
