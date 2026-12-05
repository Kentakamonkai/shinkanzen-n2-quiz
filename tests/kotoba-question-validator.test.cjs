"use strict";

const assert = require("node:assert/strict");
const { test } = require("node:test");
const { validateQuestionRecord, validateQuestionCollection } = require("../scripts/kotoba-question-validator.cjs");

function validRecord() {
  return {
    schemaVersion: 1,
    id: "n2-grammar-000123",
    module: "文法N2",
    kind: "choice",
    source: { language: "ja", prompt: "説明書を読んで（　）、この機械を使わないでください。" },
    choices: [
      { id: "choice-a", text: "からでないと" },
      { id: "choice-b", text: "からには" },
      { id: "choice-c", text: "うちに" },
      { id: "choice-d", text: "たびに" }
    ],
    answer: { choiceId: "choice-a" },
    status: "published",
    translations: {
      fr: {
        prompt: "Ne faites pas fonctionner cette machine sans avoir lu le mode d'emploi.",
        status: "verified",
        provenance: {
          source: "Relecture face au japonais",
          reviewedAt: "2026-12-05T00:00:00Z",
          reviewer: "review-log-001"
        }
      }
    }
  };
}

test("accepts a canonical choice question with a verified locale", () => {
  assert.deepEqual(validateQuestionRecord(validRecord()), []);
});

test("rejects duplicate question IDs in a collection", () => {
  const record = validRecord();
  const errors = validateQuestionCollection([record, structuredClone(record)]);
  assert.ok(errors.some(error => error.message.includes("duplicate question ID")));
});

test("rejects duplicate choice IDs", () => {
  const record = validRecord();
  record.choices[1].id = record.choices[0].id;
  assert.ok(validateQuestionRecord(record).some(error => error.message.includes("duplicate choice ID")));
});

test("rejects a correct answer that does not reference a choice", () => {
  const record = validRecord();
  record.answer.choiceId = "missing-choice";
  assert.ok(validateQuestionRecord(record).some(error => error.path === "$.answer.choiceId"));
});

test("does not treat an unreviewed translation as verified", () => {
  const record = validRecord();
  record.translations.fr.status = "needs_review";
  delete record.translations.fr.provenance;
  assert.ok(validateQuestionRecord(record).some(error => error.message.includes("at least one verified locale")));
});

test("requires review provenance before a locale can be marked verified", () => {
  const record = validRecord();
  delete record.translations.fr.provenance;
  assert.ok(validateQuestionRecord(record).some(error => error.path === "$.translations.fr.provenance"));
});

test("rejects unsupported locales and orphaned choice translations", () => {
  const record = validRecord();
  record.translations.xx = { prompt: "translation", status: "needs_review" };
  record.translations.fr.choices = { "unknown-choice": "Choix" };
  const errors = validateQuestionRecord(record);
  assert.ok(errors.some(error => error.path === "$.translations.xx"));
  assert.ok(errors.some(error => error.path === "$.translations.fr.choices.unknown-choice"));
});

test("supports non-choice records such as kanji flashcards", () => {
  const record = {
    schemaVersion: 1,
    id: "kanji-step-2-0001",
    module: "漢字",
    kind: "flashcard",
    kanji: "危",
    word: "危険",
    reading: "きけん",
    step: 1,
    number: 1,
    source: { language: "ja", prompt: "危険" },
    choices: [],
    answer: { text: "きけん" },
    status: "draft",
    translations: {
      fr: { definition: "Danger ; situation présentant un risque.", status: "needs_review" }
    }
  };
  assert.deepEqual(validateQuestionRecord(record), []);
});

test("rejects published records without any verified translation", () => {
  const record = validRecord();
  record.translations.fr.status = "draft";
  delete record.translations.fr.provenance;
  assert.ok(validateQuestionRecord(record).length > 0);
});


test("validates theme-betsu category-specific metadata", () => {
  const record = {
    schemaVersion: 1,
    id: "theme-kanji-ch1-example",
    module: "テーマ別",
    category: "kanji",
    themeCategory: "kanji",
    chapter: 1,
    kind: "text",
    source: { language: "ja", prompt: "始める" },
    choices: [],
    answer: { text: "はじめる" },
    status: "draft",
    translations: {},
    word: "始める",
    reading: "はじめる",
    group: "A"
  };
  assert.deepEqual(validateQuestionRecord(record), []);
  record.group = "C";
  assert.ok(validateQuestionRecord(record).some(error => error.path === "$.group"));
});
