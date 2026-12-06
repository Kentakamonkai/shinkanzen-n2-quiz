"use strict";

const assert = require("node:assert/strict");
const { test } = require("node:test");
const runtime = require("../scripts/kotoba-canonical-runtime.js");
const adapterApi = require("../scripts/kotoba-canonical-legacy-adapter.js");

function canonicalQuestion(id, prompt, choices, answerIndex) {
  return {
    schemaVersion: 1,
    id,
    module: "文法N2",
    kind: "choice",
    source: { language: "ja", prompt },
    choices: choices.map(([choiceId, text]) => ({ id: choiceId, text })),
    answer: { choiceId: choices[answerIndex][0] },
    translations: {}
  };
}

function fixture() {
  const canonical = canonicalQuestion("canonical-a", "質問A（　）。", [
    ["a", "選択肢A"], ["b", "選択肢B"], ["c", "選択肢C"], ["d", "選択肢D"]
  ], 2);
  const legacy = {
    id: "legacy-a",
    prompt: "質問A（　）。",
    choices: ["選択肢C", "選択肢A", "選択肢D", "選択肢B"],
    answer: 0
  };
  const index = runtime.indexCanonicalBanks([[canonical]]);
  const adapter = adapterApi.createLegacyQuestionAdapter(index, [{
    legacyKey: "source-a",
    canonicalId: "canonical-a",
    choiceIdsByLegacyIndex: ["c", "a", "d", "b"]
  }]);
  return { canonical, legacy, index, adapter };
}

test("legacy identity is resolved only by an explicit key, independent of bank position", () => {
  const { canonical, legacy, adapter } = fixture();
  assert.equal(adapter.resolve(legacy, "source-a"), canonical);
  assert.equal(adapter.resolve(legacy, "unknown"), null);
  assert.equal(adapter.resolve({ ...legacy, id: "different-id" }, "source-a"), canonical);
  assert.equal(adapter.size, 1);
});

test("legacy choice order is preserved through explicit choice IDs", () => {
  const { legacy, adapter } = fixture();
  assert.deepEqual(adapter.toCanonicalAnswer(legacy, "source-a", 0), {
    questionId: "canonical-a", choiceId: "c"
  });
  assert.deepEqual(adapter.toCanonicalAnswer(legacy, "source-a", 1), {
    questionId: "canonical-a", choiceId: "a"
  });
  assert.equal(adapter.toLegacyChoiceIndex("canonical-a", "source-a", "d"), 2);
  assert.equal(adapter.toLegacyChoiceIndex("other", "source-a", "d"), null);
});

test("adapter rejects prompt, choice order/content and correct-answer mismatches", () => {
  const { legacy, adapter } = fixture();
  assert.throws(() => adapter.resolve({ ...legacy, prompt: "別の質問" }, "source-a"), /prompt does not match/);
  assert.throws(() => adapter.resolve({ ...legacy, choices: ["選択肢A", ...legacy.choices.slice(1)] }, "source-a"), /choice order\/content mismatch/);
  assert.throws(() => adapter.resolve({ ...legacy, answer: 1 }, "source-a"), /correct answer does not match/);
  assert.throws(() => adapter.toCanonicalAnswer(legacy, "source-a", 4), /out of range/);
});

test("mapping creation rejects missing, duplicate or invalid choice identities", () => {
  const { index } = fixture();
  const base = { legacyKey: "source-a", canonicalId: "canonical-a" };
  assert.throws(() => adapterApi.createLegacyQuestionAdapter(index, [base]), /explicitly cover every legacy choice/);
  assert.throws(() => adapterApi.createLegacyQuestionAdapter(index, [
    { ...base, choiceIdsByLegacyIndex: ["a", "a", "c", "d"] }
  ]), /Duplicate canonical choice ID/);
  assert.throws(() => adapterApi.createLegacyQuestionAdapter(index, [
    { ...base, choiceIdsByLegacyIndex: ["a", "b", "c", "missing"] }
  ]), /unknown canonical choice ID/);
  assert.throws(() => adapterApi.createLegacyQuestionAdapter(index, [
    { ...base, canonicalId: "missing", choiceIdsByLegacyIndex: ["a", "b", "c", "d"] }
  ]), /Unknown canonical question ID/);
  assert.throws(() => adapterApi.createLegacyQuestionAdapter(index, [
    { ...base, choiceIdsByLegacyIndex: ["a", "b", "c", "d"] },
    { ...base, choiceIdsByLegacyIndex: ["a", "b", "c", "d"] }
  ]), /Duplicate legacy question key/);
});

test("legacy keys may represent authored IDs or business keys such as translationIndex", () => {
  const { canonical, legacy } = fixture();
  const index = runtime.indexCanonicalBanks([[canonical]]);
  const adapter = adapterApi.createLegacyQuestionAdapter(index, [{
    legacyKey: "translationIndex:17",
    canonicalId: "canonical-a",
    choiceIdsByLegacyIndex: ["c", "a", "d", "b"]
  }]);
  assert.equal(adapter.resolve(legacy, "translationIndex:17"), canonical);
  assert.equal(adapter.resolve(legacy, "17"), null);
  assert.equal(adapter.resolve(legacy, "0"), null);
});

test("saved session adaptation preserves the saved order and answer-position semantics", () => {
  const first = canonicalQuestion("canonical-a", "質問A（　）。", [
    ["a", "選択肢A"], ["b", "選択肢B"], ["c", "選択肢C"], ["d", "選択肢D"]
  ], 2);
  const second = canonicalQuestion("canonical-b", "質問B（　）。", [
    ["e", "選択肢E"], ["f", "選択肢F"], ["g", "選択肢G"], ["h", "選択肢H"]
  ], 1);
  const index = runtime.indexCanonicalBanks([[first, second]]);
  const adapter = adapterApi.createLegacyQuestionAdapter(index, [
    { legacyKey: "legacy-a", canonicalId: "canonical-a", choiceIdsByLegacyIndex: ["c", "a", "d", "b"] },
    { legacyKey: "legacy-b", canonicalId: "canonical-b", choiceIdsByLegacyIndex: ["h", "f", "e", "g"] }
  ]);
  const questions = [
    { id: "legacy-a", prompt: "質問A（　）。", choices: ["選択肢C", "選択肢A", "選択肢D", "選択肢B"], answer: 0 },
    { id: "legacy-b", prompt: "質問B（　）。", choices: ["選択肢H", "選択肢F", "選択肢E", "選択肢G"], answer: 1 }
  ];
  const session = {
    sessionId: "saved-session",
    subjectId: "random-all",
    order: [1, 0],
    answers: { "0": "1", "1": 0 },
    randomAllQuestionBank: questions
  };
  const before = JSON.stringify(session);
  const adapted = adapterApi.adaptLegacySession(
    session,
    session.randomAllQuestionBank,
    adapter,
    question => question.id
  );
  assert.deepEqual(adapted.entries.map(entry => entry.questionIndex), [1, 0]);
  assert.deepEqual(adapted.entries.map(entry => entry.canonicalQuestion.id), ["canonical-b", "canonical-a"]);
  assert.deepEqual(adapted.entries.map(entry => entry.selectedChoiceId), ["f", "c"]);
  assert.equal(JSON.stringify(session), before);
});

test("saved sessions fail closed when snapshots or explicit mappings are missing", () => {
  const { legacy, adapter } = fixture();
  const session = { order: [0], answers: {} };
  assert.throws(() => adapterApi.adaptLegacySession(session, [], adapter, q => q.id), /references a missing question/);
  assert.throws(() => adapterApi.adaptLegacySession(session, [legacy], adapter, () => "missing"), /No explicit canonical mapping/);
  assert.throws(() => adapterApi.adaptLegacySession({ order: [1], answers: {} }, [legacy], adapter, q => q.id), /references a missing question/);
});
