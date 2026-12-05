"use strict";

const assert = require("node:assert/strict");
const { test } = require("node:test");
const { adaptLegacyQuestion, adaptLegacyCollection } = require("../scripts/kotoba-question-adapter.cjs");
const { validateQuestionRecord, validateQuestionCollection, LOCALES } = require("../scripts/kotoba-question-validator.cjs");

function legacyQuestion(overrides = {}) {
  return {
    id: "n2-extra-02-031",
    ch: 2,
    kind: "blank",
    prompt: "会議の（　　　）なので、後ほどお電話します。",
    choices: ["最中", "うちに", "一方だ", "としている"],
    answer: 0,
    grammar: "saichu",
    translations: Object.fromEntries(LOCALES.map(locale => [locale, "translation-" + locale])),
    ...overrides
  };
}

test("adapter creates a canonical draft with stable choice IDs and an ID-based answer", () => {
  const record = adaptLegacyQuestion(legacyQuestion(), { sourceFile: "n2-extra-questions.js" });
  assert.equal(record.schemaVersion, 1);
  assert.equal(record.id, "n2-extra-02-031");
  assert.equal(record.kind, "choice");
  assert.equal(record.source.language, "ja");
  assert.equal(record.choices[0].id, "n2-extra-02-031:choice:01");
  assert.equal(record.answer.choiceId, record.choices[0].id);
  assert.equal(record.module, "文法N2");
  assert.equal(record.chapter, 2);
  assert.equal(record.category, "saichu");
  assert.equal(record.status, "draft");
  assert.deepEqual(validateQuestionRecord(record), []);
});

test("legacy translations are imported as needs_review, never silently verified", () => {
  const record = adaptLegacyQuestion(legacyQuestion());
  assert.deepEqual(Object.keys(record.translations).sort(), LOCALES.slice().sort());
  for (const locale of LOCALES) {
    assert.equal(record.translations[locale].status, "needs_review");
    assert.equal(record.translations[locale].prompt, "translation-" + locale);
    assert.ok(!record.translations[locale].provenance.reviewer);
    assert.ok(!record.translations[locale].provenance.reviewedAt);
  }
});

test("missing or blank legacy translations stay absent", () => {
  const record = adaptLegacyQuestion(legacyQuestion({ translations: { fr: "  ", en: "English" } }));
  assert.deepEqual(Object.keys(record.translations), ["en"]);
  assert.equal(record.translations.en.status, "needs_review");
});

test("adapter does not invent unsupported locales", () => {
  assert.throws(() => adaptLegacyQuestion(legacyQuestion({ translations: { xx: "unknown locale" } })), /Unsupported translation locale/);
});

test("adapter rejects invalid answer indexes and malformed choices", () => {
  assert.throws(() => adaptLegacyQuestion(legacyQuestion({ answer: 4 })), /answer index/);
  assert.throws(() => adaptLegacyQuestion(legacyQuestion({ choices: ["", "valid"] })), /non-empty strings/);
});

test("collection adapter rejects duplicate stable question IDs", () => {
  assert.throws(() => adaptLegacyCollection([legacyQuestion(), legacyQuestion()]), /Duplicate legacy question ID/);
});

test("adapted collections remain structurally valid and preserve question IDs", () => {
  const records = adaptLegacyCollection([
    legacyQuestion(),
    legacyQuestion({ id: "n2-extra-02-032", prompt: "食事の（　　　）に、停電が起きた。" })
  ]);
  assert.equal(records.length, 2);
  assert.deepEqual(records.map(record => record.id), ["n2-extra-02-031", "n2-extra-02-032"]);
  assert.deepEqual(validateQuestionCollection(records), []);
});

test("N3 promptTranslations are imported by exact locale as needs_review", () => {
  const promptTranslations = Object.fromEntries(LOCALES.map(locale => [locale, "prompt-" + locale]));
  const record = adaptLegacyQuestion(legacyQuestion({
    translations: undefined,
    promptTranslations,
    id: "n3-1-new-001",
    ch: undefined,
    grammar: undefined
  }), { module: "文法N3", sourceFile: "n3.js" });
  assert.equal(record.module, "文法N3");
  assert.deepEqual(Object.keys(record.translations).sort(), LOCALES.slice().sort());
  for (const locale of LOCALES) {
    assert.equal(record.translations[locale].prompt, "prompt-" + locale);
    assert.equal(record.translations[locale].status, "needs_review");
    assert.match(record.translations[locale].provenance.notes, /promptTranslations/);
  }
  assert.deepEqual(validateQuestionRecord(record), []);
});

test("N3 manual French-only prompt translations remain French-only without fabricated locales", () => {
  const record = adaptLegacyQuestion(legacyQuestion({
    translations: undefined,
    promptTranslations: { fr: "Traduction française" },
    id: "n3-manual-001"
  }), { module: "文法N3", sourceFile: "n3.js" });
  assert.deepEqual(Object.keys(record.translations), ["fr"]);
  assert.equal(record.translations.fr.prompt, "Traduction française");
  assert.equal(record.translations.fr.status, "needs_review");
  assert.deepEqual(validateQuestionRecord(record), []);
});

test("adapter rejects duplicate locale values across translations and promptTranslations", () => {
  assert.throws(() => adaptLegacyQuestion(legacyQuestion({
    translations: { fr: "ancienne" },
    promptTranslations: { fr: "nouvelle" }
  })), /Duplicate prompt translation locale/);
});
