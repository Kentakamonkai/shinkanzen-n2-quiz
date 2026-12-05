"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { LOCALES } = require("../scripts/kotoba-question-validator.cjs");
const {
  EXPECTED_TOTAL,
  CORRECTED_IDS,
  loadN2ExtraRuntimeQuestions,
  buildN2ExtraCanonical,
  serialize
} = require("../scripts/build-n2-extra-canonical.cjs");

const ROOT = path.resolve(__dirname, "..");
const OUTPUT = path.join(ROOT, "data", "kotoba-n2-extra.v1.json");

test("N2 extra migration preserves all 240 questions and 30 per chapter", () => {
  const records = buildN2ExtraCanonical();
  assert.equal(records.length, EXPECTED_TOTAL);
  assert.equal(new Set(records.map(record => record.id)).size, EXPECTED_TOTAL);
  for (let chapter = 1; chapter <= 8; chapter++) {
    assert.equal(records.filter(record => record.chapter === chapter).length, 30);
  }
  assert.equal(records[0].id, "n2-extra-01-001");
  assert.equal(records.at(-1).id, "n2-extra-08-240");
});

test("all 11 prompt locales are attached to the matching stable question ID", () => {
  const runtime = loadN2ExtraRuntimeQuestions();
  const byId = new Map(runtime.map(question => [question.id, question]));
  const records = buildN2ExtraCanonical();
  for (const record of records) {
    const source = byId.get(record.id);
    assert.ok(source, "Missing runtime source for " + record.id);
    assert.deepEqual(Object.keys(record.translations).sort(), [...LOCALES].sort());
    for (const locale of LOCALES) {
      assert.equal(record.translations[locale].prompt, source.translations[locale], record.id + "/" + locale);
      assert.equal(record.translations[locale].status, "needs_review");
    }
  }
});

test("manual corrections use their corrected stable IDs", () => {
  const ids = new Set(buildN2ExtraCanonical().map(record => record.id));
  for (const id of CORRECTED_IDS) assert.ok(ids.has(id), "Missing corrected ID " + id);
});

test("choice IDs and answer references survive canonical migration", () => {
  for (const record of buildN2ExtraCanonical()) {
    const choiceIds = new Set(record.choices.map(choice => choice.id));
    assert.equal(choiceIds.size, record.choices.length, record.id);
    assert.ok(choiceIds.has(record.answer.choiceId), record.id);
  }
});

test("canonical N2 extra artifact is deterministic and current", () => {
  const expected = serialize(buildN2ExtraCanonical());
  assert.equal(fs.readFileSync(OUTPUT, "utf8"), expected);
});
