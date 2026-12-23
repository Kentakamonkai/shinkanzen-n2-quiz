"use strict";

const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { test } = require("node:test");

const { indexCanonicalBanks } = require("../scripts/kotoba-canonical-runtime.js");
const { createLegacyQuestionAdapter, adaptLegacySession } =
  require("../scripts/kotoba-canonical-legacy-adapter.js");
const { createAuditedLegacyMappings } = require("../scripts/kotoba-audited-legacy-mappings.cjs");
const { createN2BaseTranslationIndexMappings } =
  require("../scripts/kotoba-n2-base-index-mappings.cjs");
const { createMainConsumerAdapter } = require("../scripts/kotoba-main-consumer-adapter.js");
const { loadN2ExtraRuntimeQuestions } = require("../scripts/build-n2-extra-canonical.cjs");
const { loadN3RuntimeQuestions } = require("../scripts/build-n3-canonical.cjs");
const { loadLegacyQuestions: loadVocabularyQuestions } =
  require("../scripts/build-vocabulary-canonical.cjs");
const { loadLegacySources: loadN2BaseSources } =
  require("../scripts/build-n2-base-canonical.cjs");
const { loadLegacyRows: loadKanjiRows } = require("../scripts/build-kanji-canonical.cjs");
const { buildKanjiIdentityAudit } = require("../scripts/kotoba-kanji-identity-audit.cjs");
const { auditThemeBetsuIdentity } = require("../scripts/kotoba-theme-betsu-identity-audit.cjs");

const ROOT = path.resolve(__dirname, "..");
const BANK_FILES = [
  "kotoba-n2-base.v1.json",
  "kotoba-n2-extra.v1.json",
  "kotoba-n3.v1.json",
  "kotoba-vocabulary.v1.json",
  "kotoba-kanji.v1.json",
  "kotoba-theme-betsu.v1.json"
];

function loadCanonicalBanks() {
  return BANK_FILES.map(file =>
    JSON.parse(fs.readFileSync(path.join(ROOT, "data", file), "utf8"))
  );
}

function buildChoiceMappings(questions, canonicalById, canonicalIdForLegacy, legacyKeyForQuestion) {
  return questions.map(question => {
    const legacyKey = legacyKeyForQuestion(question);
    const canonicalId = canonicalIdForLegacy(question);
    const record = canonicalById.get(canonicalId);
    assert.ok(record, "canonical record exists for " + legacyKey);
    assert.equal(record.kind, "choice", "choice bank record for " + legacyKey);
    assert.equal(record.choices.length, question.choices.length, "choice count for " + legacyKey);
    return {
      legacyKey,
      canonicalId,
      // Freeze canonical choice IDs in the legacy display order. resolve()
      // independently verifies every Japanese choice string at that position.
      choiceIdsByLegacyIndex: record.choices.map(choice => choice.id)
    };
  });
}

function verifyChoiceBank(name, questions, adapter, legacyKeyForQuestion) {
  assert.ok(Array.isArray(questions), name + " legacy questions are an array");
  assert.ok(questions.length > 0, name + " is non-empty");

  for (const question of questions) {
    const key = legacyKeyForQuestion(question);
    const canonical = adapter.resolve(question, key);
    assert.ok(canonical, name + " resolves " + key);
    assert.equal(canonical.source.prompt, question.prompt, name + " prompt " + key);
    assert.deepEqual(
      canonical.choices.map(choice => choice.text),
      Array.from(question.choices),
      name + " choice order " + key
    );
    assert.equal(
      canonical.choices.find(choice => choice.id === canonical.answer.choiceId).text,
      question.choices[question.answer],
      name + " correct answer " + key
    );

    for (let choiceIndex = 0; choiceIndex < question.choices.length; choiceIndex++) {
      const converted = adapter.toCanonicalAnswer(question, key, choiceIndex);
      assert.equal(converted.questionId, canonical.id);
      assert.equal(
        adapter.toLegacyChoiceIndex(canonical.id, key, converted.choiceId),
        choiceIndex,
        name + " round-trip choice index " + key + "/" + choiceIndex
      );
    }
  }

  for (const question of questions.slice().reverse()) {
    assert.ok(adapter.resolve(question, legacyKeyForQuestion(question)), name + " reverse-order resolution");
  }

  const first = questions[0];
  const last = questions[questions.length - 1];
  const snapshot = [first, last];
  const session = {
    sessionId: "adapter-bank-validation-" + name,
    subjectId: name,
    order: [1, 0],
    answers: { "0": String(last.answer), "1": first.answer },
    snapshot
  };
  const before = JSON.stringify(session);
  const view = adaptLegacySession(session, snapshot, adapter, legacyKeyForQuestion);
  assert.deepEqual(view.entries.map(entry => entry.canonicalQuestion.id), [
    adapter.resolve(last, legacyKeyForQuestion(last)).id,
    adapter.resolve(first, legacyKeyForQuestion(first)).id
  ], name + " saved session order");
  assert.deepEqual(view.entries.map(entry => entry.selectedChoiceId), [
    adapter.toCanonicalAnswer(last, legacyKeyForQuestion(last), last.answer).choiceId,
    adapter.toCanonicalAnswer(first, legacyKeyForQuestion(first), first.answer).choiceId
  ], name + " saved session answers");
  assert.equal(JSON.stringify(session), before, name + " session is not mutated");

  const sample = questions[0];
  const sampleKey = legacyKeyForQuestion(sample);
  assert.throws(() => adapter.resolve({ ...sample, prompt: sample.prompt + "改" }, sampleKey), /prompt does not match/);
  const alteredChoices = sample.choices.slice();
  alteredChoices[0] = alteredChoices[0] + "改";
  assert.throws(() => adapter.resolve({ ...sample, choices: alteredChoices }, sampleKey), /choice order\/content mismatch/);
}

test("legacy-to-canonical adapter validates every choice question in all four runtime choice banks", () => {
  const banks = loadCanonicalBanks();
  const canonicalById = new Map(banks.flat().map(record => [record.id, record]));
  const canonicalIndex = indexCanonicalBanks(banks);

  const auditedMappings = createAuditedLegacyMappings(banks);
  const canonicalIdByLegacyId = new Map(auditedMappings.map(entry => [entry.legacyId, entry.canonicalId]));
  const n2Extra = loadN2ExtraRuntimeQuestions();
  const n3 = loadN3RuntimeQuestions();
  const vocabulary = loadVocabularyQuestions();
  const n2Base = loadN2BaseSources().questions;

  const n2ExtraMappings = buildChoiceMappings(
    n2Extra, canonicalById, question => canonicalIdByLegacyId.get(question.id), question => question.id
  );
  const n3Mappings = buildChoiceMappings(
    n3, canonicalById, question => canonicalIdByLegacyId.get(question.id), question => question.id
  );
  const vocabularyMappings = buildChoiceMappings(
    vocabulary, canonicalById, question => canonicalIdByLegacyId.get(question.id), question => question.id
  );

  const n2BaseEntries = createN2BaseTranslationIndexMappings(banks[0]);
  const n2BaseIdByIndex = new Map(n2BaseEntries.map(entry => [entry.translationIndex, entry.canonicalId]));
  const n2BaseMappings = buildChoiceMappings(
    n2Base, canonicalById,
    question => n2BaseIdByIndex.get(question.translationIndex),
    question => "translationIndex:" + question.translationIndex
  );

  const allMappings = [
    ...n2BaseMappings,
    ...n2ExtraMappings,
    ...n3Mappings,
    ...vocabularyMappings
  ];
  const adapter = createLegacyQuestionAdapter(canonicalIndex, allMappings);
  const mainConsumerAdapter = createMainConsumerAdapter(canonicalIndex, banks, { createLegacyQuestionAdapter });
  assert.equal(mainConsumerAdapter.size, 440);
  for (const question of [...n2Base, ...n2Extra]) {
    const canonical = mainConsumerAdapter.resolve(question);
    assert.ok(canonical, "shared main consumer resolves " + (question.id || question.translationIndex));
    const view = mainConsumerAdapter.toDisplayQuestion(question);
    assert.equal(view.prompt, canonical.source.prompt);
    assert.deepEqual(Array.from(view.choices), canonical.choices.map(choice => choice.text));
    assert.equal(view.answer, canonical.choices.findIndex(choice => choice.id === canonical.answer.choiceId));
  }
  n2Base.forEach((question, index) => {
    const mixed = { ...question, id: "mix-n2-" + (question.id || index), _sourceSubject: "grammar" };
    assert.ok(mainConsumerAdapter.resolve(mixed), "Random All/Boss N2 base resolves by translationIndex");
  });
  n2Extra.forEach(question => {
    const mixed = { ...question, id: "mix-n2-" + question.id, _sourceSubject: "grammar" };
    assert.ok(mainConsumerAdapter.resolve(mixed), "Random All/Boss N2 extra resolves by stable wrapped ID");
  });

  assert.equal(n2BaseMappings.length, 200);
  assert.equal(n2ExtraMappings.length, 240);
  assert.equal(n3Mappings.length, 400);
  assert.equal(vocabularyMappings.length, 606);
  assert.equal(allMappings.length, 1446);
  assert.equal(adapter.size, 1446);

  verifyChoiceBank("n2-base", n2Base, adapter, question => "translationIndex:" + question.translationIndex);
  verifyChoiceBank("n2-extra", n2Extra, adapter, question => question.id);
  verifyChoiceBank("n3", n3, adapter, question => question.id);
  verifyChoiceBank("vocabulary", vocabulary, adapter, question => question.id);

  assert.equal(adapter.resolve(n2Base[0], "0"), null, "N2 base does not fall back to array position");
  assert.equal(adapter.resolve(n2Base[0], "translationIndex:999"), null, "unknown N2 business key fails closed");
  assert.equal(adapter.resolve(n2Extra[0], "wrong-id"), null, "unknown source ID fails closed");
});

test("the two non-choice banks retain their specialized exhaustive identity proofs", () => {
  const banks = loadCanonicalBanks();
  const kanjiMappings = buildKanjiIdentityAudit(loadKanjiRows(), banks[4]);
  const themeReport = auditThemeBetsuIdentity({ records: banks[5] });

  assert.equal(kanjiMappings.length, 773);
  assert.equal(new Set(kanjiMappings.map(item => item.legacyKey)).size, 773);
  assert.equal(new Set(kanjiMappings.map(item => item.canonicalId)).size, 773);

  assert.equal(themeReport.total, 381);
  assert.deepEqual(themeReport.counts, { vocabulary: 179, grammar: 73, kanji: 129 });
  assert.equal(new Set(themeReport.mappings.map(item => item.canonicalId)).size, 381);

  assert.ok(banks[4].every(record => record.kind === "flashcard"));
  assert.equal(banks[5].filter(record => record.kind === "choice").length, 252);
  assert.equal(banks[5].filter(record => record.kind === "text").length, 129);
});

test("all six canonical banks total 2,600 unique questions and retain review statuses", () => {
  const banks = loadCanonicalBanks();
  const records = banks.flat();
  assert.deepEqual(banks.map(bank => bank.length), [200, 240, 400, 606, 773, 381]);
  assert.equal(records.length, 2600);
  assert.equal(new Set(records.map(record => record.id)).size, 2600);
  for (const record of records) {
    for (const translation of Object.values(record.translations || {})) {
      assert.notEqual(translation.status, "verified", record.id + " must not be promoted by a technical mapping test");
    }
  }
});
