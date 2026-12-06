"use strict";

const assert = require("node:assert/strict");
const { test } = require("node:test");
const runtime = require("../scripts/kotoba-canonical-runtime.js");

function q(id, translation, kind = "choice") {
  return {
    schemaVersion: 1,
    id,
    module: "文法N2",
    kind,
    source: { language: "ja", prompt: "日本語の問題" },
    choices: [{ id: id + ":a", text: "選択肢A" }, { id: id + ":b", text: "選択肢B" }],
    answer: { choiceId: id + ":b" },
    translations: translation ? { fr: translation } : {}
  };
}

test("canonical questions are indexed and resolved by stable ID, not array position", () => {
  const first = q("bank-a-001", { prompt: "A", status: "verified" });
  const second = q("bank-a-002", { prompt: "B", status: "verified" });
  const index = runtime.indexCanonicalBanks([[second, first]]);
  assert.equal(runtime.resolveQuestionById(index, "bank-a-001"), first);
  assert.equal(runtime.resolveQuestionById(index, "bank-a-002"), second);
  assert.equal(runtime.resolveQuestionById(index, "missing"), null);
});

test("duplicate or malformed canonical IDs are rejected", () => {
  assert.throws(() => runtime.indexCanonicalBanks([[q("same"), q("same")]]), /Duplicate canonical question ID/);
  assert.throws(() => runtime.indexCanonicalBanks([[{ schemaVersion: 1, id: "missing-source" }]]), /Invalid canonical question/);
});

test("only verified locale fields are returned and no other locale is used", () => {
  const question = q("strict-001", { prompt: "English prompt", status: "verified" });
  question.translations.en = question.translations.fr;
  delete question.translations.fr;
  assert.equal(runtime.resolveLocalizedField(question, "fr", "prompt", "Unavailable"), "Unavailable");
  question.translations.fr = { prompt: "Unreviewed", status: "needs_review" };
  assert.equal(runtime.resolveLocalizedField(question, "fr", "prompt", "Unavailable"), "Unavailable");
  question.translations.fr = { prompt: "Verified", status: "verified" };
  assert.equal(runtime.resolveLocalizedField(question, "fr", "prompt", "Unavailable"), "Verified");
});

test("flashcards resolve definitions while choice questions resolve prompts", () => {
  const choice = q("choice-001", { prompt: "Question localisée", definition: "Ne doit pas remplacer", status: "verified" });
  const flashcard = q("card-001", { definition: "Définition", status: "verified" }, "flashcard");
  const index = runtime.indexCanonicalBanks([[choice, flashcard]]);
  assert.equal(runtime.resolveQuestionDisplay(index, choice.id, "fr", "Unavailable").localizedPrompt, "Question localisée");
  assert.equal(runtime.resolveQuestionDisplay(index, flashcard.id, "fr", "Unavailable").localizedPrompt, "Définition");
});

test("display resolution preserves stable choice IDs and answer reference", () => {
  const question = q("display-001", { prompt: "Question", status: "verified" });
  const index = runtime.indexCanonicalBanks([[question]]);
  const view = runtime.resolveQuestionDisplay(index, question.id, "fr", "Unavailable");
  assert.equal(view.correctChoiceId, "display-001:b");
  assert.deepEqual(view.choices.map(choice => choice.id), ["display-001:a", "display-001:b"]);
  assert.equal(question.answer.choiceId, "display-001:b");
});

test("legacy records are not treated as canonical and cannot be looked up by position", () => {
  const legacy = { id: "legacy", translations: { fr: "Legacy" } };
  const index = runtime.indexCanonicalBanks([[q("canonical-001", { prompt: "C", status: "verified" })]]);
  assert.equal(runtime.resolveLocalizedField(legacy, "fr", "prompt", "Unavailable"), null);
  assert.equal(runtime.resolveQuestionById(index, "0"), null);
});
