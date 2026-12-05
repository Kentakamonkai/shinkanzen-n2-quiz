"use strict";

const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { test } = require("node:test");
const {
  EXPECTED,
  buildKanjiCanonical,
  serialize
} = require("../scripts/build-kanji-canonical.cjs");
const { validateQuestionCollection } = require("../scripts/kotoba-question-validator.cjs");

const OUTPUT = path.join(__dirname, "..", "data", "kotoba-kanji.v1.json");

test("kanji migration preserves all 773 rows and the Step 1/Step 2 inventory", () => {
  const records = buildKanjiCanonical();
  assert.equal(records.length, EXPECTED.total);
  assert.equal(records.filter(record => record.step === 1).length, EXPECTED.step1);
  assert.equal(records.filter(record => record.step === 2).length, EXPECTED.step2);
  assert.deepEqual(validateQuestionCollection(records), []);
});

test("each lexical row has a stable content-derived ID and preserves its source fields", () => {
  const records = buildKanjiCanonical();
  assert.equal(new Set(records.map(record => record.id)).size, EXPECTED.total);
  for (const record of records) {
    assert.equal(record.module, "漢字");
    assert.equal(record.kind, "flashcard");
    assert.ok(record.kanji);
    assert.ok(record.word);
    assert.ok(record.reading);
    assert.ok(record.source.explanation);
    assert.equal(record.source.prompt, record.word);
    assert.equal(record.answer.text, record.word);
    assert.ok(record.provenance.sourceFile);
    assert.ok(record.provenance.sourceId);
    assert.ok([1, 2].includes(record.step));
    assert.ok(record.number >= 1);
  }
});

test("repeated word/reading pairs remain separate when their examples differ", () => {
  const records = buildKanjiCanonical();
  const groups = new Map();
  for (const record of records) {
    const key = JSON.stringify([record.step, record.number, record.kanji, record.word, record.reading]);
    groups.set(key, (groups.get(key) || 0) + 1);
  }
  assert.equal([...groups.values()].filter(count => count > 1).length, 12);
  assert.equal(records.length, EXPECTED.total);
});

test("the sole legacy Spanish example is preserved as needs_review; no other translations are invented", () => {
  const records = buildKanjiCanonical();
  const translated = records.filter(record => Object.keys(record.translations).length > 0);
  assert.equal(translated.length, EXPECTED.translated);
  assert.deepEqual(Object.keys(translated[0].translations), ["es"]);
  assert.equal(translated[0].translations.es.status, "needs_review");
  assert.ok(translated[0].translations.es.explanation);
  assert.equal(records.filter(record => record.translations.fr).length, 0);
});

test("canonical kanji serialization is deterministic and matches the committed artifact", () => {
  const first = serialize(buildKanjiCanonical());
  assert.equal(first, serialize(buildKanjiCanonical()));
  assert.equal(fs.readFileSync(OUTPUT, "utf8"), first);
});
