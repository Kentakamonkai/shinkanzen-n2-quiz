"use strict";

const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { test } = require("node:test");
const {
  EXPECTED,
  buildVocabularyCanonical,
  serialize
} = require("../scripts/build-vocabulary-canonical.cjs");
const { LOCALES, validateQuestionCollection } = require("../scripts/kotoba-question-validator.cjs");

const OUTPUT = path.join(__dirname, "..", "data", "kotoba-vocabulary.v1.json");

test("vocabulary migration preserves all 606 questions and their week/day distribution", () => {
  const records = buildVocabularyCanonical();
  assert.equal(records.length, EXPECTED.total);
  assert.equal(new Set(records.map(record => record.id)).size, EXPECTED.total);
  assert.deepEqual(
    [1, 2, 3].map(week => records.filter(record => record.week === week).length),
    [191, 167, 248]
  );
  assert.deepEqual(validateQuestionCollection(records), []);
});

test("all 11 locales preserve definitions for all 606 questions as needs_review", () => {
  const records = buildVocabularyCanonical();
  for (const locale of LOCALES) {
    const translated = records.filter(record => record.translations[locale]?.definition);
    assert.equal(translated.length, EXPECTED.translated, locale);
    for (const record of translated) {
      assert.equal(record.translations[locale].status, "needs_review");
      assert.ok(record.translations[locale].provenance?.source);
    }
  }
});

test("the two formerly missing lexical definitions are now present in all 11 locales", () => {
  const records = buildVocabularyCanonical();
  for (const id of ["w3d3_001", "w3d4_006"]) {
    const record = records.find(item => item.id === id);
    assert.ok(record, "missing vocabulary record " + id);
    for (const locale of LOCALES) {
      const translation = record.translations[locale];
      assert.ok(translation?.definition, id + " / " + locale);
      assert.equal(translation.status, "needs_review");
      assert.ok(translation.provenance?.source);
    }
  }
  assert.equal(records.filter(record => Object.keys(record.translations).length === 0).length, 0);
});

test("question, choices, answer, term, week/day and source provenance remain associated", () => {
  const records = buildVocabularyCanonical();
  for (const record of records) {
    assert.equal(record.module, "語彙");
    assert.equal(record.kind, "choice");
    assert.ok(record.term);
    assert.ok(record.week >= 1 && record.week <= 3);
    assert.ok(record.day >= 1 && record.day <= 6);
    assert.equal(record.chapter, "week-" + record.week + "-day-" + record.day);
    assert.ok(record.provenance.sourceFile);
    assert.equal(record.provenance.sourceId, record.id);
    const choiceIds = record.choices.map(choice => choice.id);
    assert.equal(new Set(choiceIds).size, choiceIds.length);
    assert.ok(choiceIds.includes(record.answer.choiceId), record.id);
    assert.equal(record.status, "draft");
  }
});

test("canonical vocabulary serialization is deterministic and matches the committed artifact", () => {
  const first = serialize(buildVocabularyCanonical());
  assert.equal(first, serialize(buildVocabularyCanonical()));
  assert.equal(fs.readFileSync(OUTPUT, "utf8"), first);
});
