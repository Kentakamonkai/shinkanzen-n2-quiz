"use strict";

const assert = require("node:assert/strict");
const { test } = require("node:test");
const { EXPECTED, buildN3Canonical, serialize } = require("../scripts/build-n3-canonical.cjs");
const { LOCALES, validateQuestionCollection } = require("../scripts/kotoba-question-validator.cjs");

test("N3 migration preserves the complete 293 + 107 question inventory", () => {
  const records = buildN3Canonical();
  assert.equal(records.length, EXPECTED.total);
  assert.equal(records.filter(record => record.provenance.sourceFile === "n3-data.js").length, EXPECTED.generated);
  assert.equal(records.filter(record => record.provenance.sourceFile === "n3-manual-data.js").length, EXPECTED.manual);
  assert.deepEqual(validateQuestionCollection(records), []);
});

test("all generated N3 prompts and explanations are imported in all 11 locales", () => {
  const generated = buildN3Canonical().filter(record => record.provenance.sourceFile === "n3-data.js");
  for (const record of generated) {
    for (const locale of LOCALES) {
      assert.ok(record.translations[locale]?.prompt, record.id + " missing prompt " + locale);
      assert.ok(record.translations[locale]?.explanation, record.id + " missing explanation " + locale);
      assert.equal(record.translations[locale].status, "needs_review");
    }
  }
});

test("manual N3 prompts remain French-only while explanations stay localized", () => {
  const manual = buildN3Canonical().filter(record => record.provenance.sourceFile === "n3-manual-data.js");
  for (const record of manual) {
    assert.ok(record.translations.fr?.prompt, record.id + " missing French prompt");
    for (const locale of LOCALES) {
      assert.ok(record.translations[locale]?.explanation, record.id + " missing explanation " + locale);
      assert.equal(record.translations[locale].status, "needs_review");
      if (locale !== "fr") assert.equal(record.translations[locale].prompt, undefined);
    }
  }
});

test("canonical N3 IDs, choice IDs and answer references are stable and valid", () => {
  const records = buildN3Canonical();
  const ids = new Set();
  for (const record of records) {
    assert.ok(!ids.has(record.id), "duplicate question ID " + record.id);
    ids.add(record.id);
    const choiceIds = record.choices.map(choice => choice.id);
    assert.equal(new Set(choiceIds).size, choiceIds.length);
    assert.ok(choiceIds.includes(record.answer.choiceId), "answer does not reference a choice: " + record.id);
    assert.equal(record.module, "文法N3");
    assert.ok(!/[A-Z]/.test(record.id), "canonical ID must satisfy lowercase schema pattern");
    assert.ok(record.provenance.sourceId, "legacy source ID must remain traceable");
    assert.equal(record.status, "draft");
  }
});

test("N3 canonical serialization is deterministic", () => {
  assert.equal(serialize(buildN3Canonical()), serialize(buildN3Canonical()));
});
