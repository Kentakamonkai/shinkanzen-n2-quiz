"use strict";

const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { test } = require("node:test");
const {
  loadLegacySources,
  LOCALES
} = require("../scripts/build-n2-base-canonical.cjs");
const {
  createN2BaseTranslationIndexMappings
} = require("../scripts/kotoba-n2-base-index-mappings.cjs");

const ROOT = path.resolve(__dirname, "..");
const canonicalRecords = JSON.parse(fs.readFileSync(
  path.join(ROOT, "data", "kotoba-n2-base.v1.json"), "utf8"
));
const { questions, translations } = loadLegacySources();

function canonicalById() {
  return new Map(canonicalRecords.map(record => [record.id, record]));
}

test("N2 base has an explicit complete translationIndex-to-canonical-ID map", () => {
  const entries = createN2BaseTranslationIndexMappings(canonicalRecords);
  assert.equal(entries.length, 200);
  assert.deepEqual(entries.map(entry => entry.translationIndex), Array.from({ length: 200 }, (_, i) => i));
  assert.equal(entries[0].canonicalId, "n2-base-001");
  assert.equal(entries[199].canonicalId, "n2-base-200");
  assert.equal(new Set(entries.map(entry => entry.canonicalId)).size, 200);
});

test("every legacy N2 base question resolves by its explicit translationIndex, independent of array order", () => {
  const shuffledQuestions = [...questions].reverse();
  const entries = createN2BaseTranslationIndexMappings(canonicalRecords);
  const mapping = new Map(entries.map(entry => [entry.translationIndex, entry.canonicalId]));
  const canonical = canonicalById();

  assert.equal(shuffledQuestions.length, 200);
  for (const legacyQuestion of shuffledQuestions) {
    const index = legacyQuestion.translationIndex;
    assert.ok(Number.isInteger(index), "legacy question must expose translationIndex");
    const canonicalId = mapping.get(index);
    assert.ok(canonicalId, "missing mapping for translationIndex " + index);
    const record = canonical.get(canonicalId);
    assert.ok(record, "missing canonical record " + canonicalId);

    assert.equal(record.provenance.sourceId, "translationIndex:" + index);
    assert.equal(record.source.prompt, legacyQuestion.prompt, canonicalId + " Japanese prompt");
    assert.deepEqual(record.choices.map(choice => choice.text), Array.from(legacyQuestion.choices), canonicalId + " ordered choices");
    assert.equal(
      record.choices.find(choice => choice.id === record.answer.choiceId).text,
      legacyQuestion.choices[legacyQuestion.answer],
      canonicalId + " correct answer"
    );

    for (const locale of LOCALES) {
      assert.equal(
        record.translations[locale].prompt,
        translations[locale][index],
        canonicalId + " / " + locale
      );
      assert.equal(record.translations[locale].status, "needs_review");
    }
  }
});

test("N2 base mapping rejects missing, duplicate, malformed and out-of-range provenance", () => {
  assert.throws(
    () => createN2BaseTranslationIndexMappings(canonicalRecords.slice(1)),
    /Expected 200 N2 base translationIndex mappings/
  );

  const duplicate = canonicalRecords.map(record => ({ ...record, provenance: { ...record.provenance } }));
  duplicate[1].provenance.sourceId = duplicate[0].provenance.sourceId;
  assert.throws(
    () => createN2BaseTranslationIndexMappings(duplicate),
    /Duplicate N2 base translationIndex/
  );

  const malformed = canonicalRecords.map(record => ({ ...record, provenance: { ...record.provenance } }));
  malformed[0].provenance.sourceId = "translationIndex:zero";
  assert.throws(
    () => createN2BaseTranslationIndexMappings(malformed),
    /Malformed N2 base translationIndex provenance/
  );

  const outOfRange = canonicalRecords.map(record => ({ ...record, provenance: { ...record.provenance } }));
  outOfRange[0].provenance.sourceId = "translationIndex:200";
  assert.throws(
    () => createN2BaseTranslationIndexMappings(outOfRange),
    /out of range/
  );
});

test("N2 base mapping rejects a canonical ID inconsistent with its explicit translationIndex", () => {
  const altered = canonicalRecords.map(record => ({ ...record, provenance: { ...record.provenance } }));
  altered[0].id = "n2-base-999";
  assert.throws(
    () => createN2BaseTranslationIndexMappings(altered),
    /Unexpected canonical ID/
  );
});
