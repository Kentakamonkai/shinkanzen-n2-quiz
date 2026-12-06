"use strict";

const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { test } = require("node:test");

const ROOT = path.resolve(__dirname, "..");

function readCanonical(file) {
  return JSON.parse(fs.readFileSync(path.join(ROOT, "data", file), "utf8"));
}

function assertIdentityAndQuestionIntegrity(label, legacyQuestions, canonicalRecords) {
  assert.equal(legacyQuestions.length, canonicalRecords.length, label + ": total count");
  const legacyById = new Map();
  for (const question of legacyQuestions) {
    assert.ok(typeof question.id === "string" && question.id.trim(), label + ": legacy ID required");
    assert.ok(!legacyById.has(question.id), label + ": duplicate legacy ID " + question.id);
    legacyById.set(question.id, question);
  }

  const canonicalBySourceId = new Map();
  for (const record of canonicalRecords) {
    const sourceId = record.provenance && record.provenance.sourceId;
    assert.ok(typeof sourceId === "string" && sourceId.trim(), label + ": canonical sourceId required");
    assert.ok(!canonicalBySourceId.has(sourceId), label + ": duplicate canonical sourceId " + sourceId);
    canonicalBySourceId.set(sourceId, record);
  }

  assert.deepEqual(
    [...canonicalBySourceId.keys()].sort(),
    [...legacyById.keys()].sort(),
    label + ": legacy and canonical source ID sets must match exactly"
  );

  for (const [id, legacy] of legacyById) {
    const canonical = canonicalBySourceId.get(id);
    assert.equal(canonical.source.prompt, legacy.prompt, label + "/" + id + ": Japanese prompt");
    assert.deepEqual(
      canonical.choices.map(choice => choice.text),
      Array.from(legacy.choices),
      label + "/" + id + ": ordered choices"
    );
    const correctChoice = canonical.choices.find(choice => choice.id === canonical.answer.choiceId);
    assert.ok(correctChoice, label + "/" + id + ": canonical answer must reference an existing choice");
    assert.equal(
      correctChoice.text,
      legacy.choices[legacy.answer],
      label + "/" + id + ": correct answer association"
    );
  }
}

test("N2 extra, N3 and vocabulary canonical banks preserve exact legacy question identity", () => {
  const n2Extra = require("../scripts/build-n2-extra-canonical.cjs");
  const n3 = require("../scripts/build-n3-canonical.cjs");
  const vocabulary = require("../scripts/build-vocabulary-canonical.cjs");

  assertIdentityAndQuestionIntegrity(
    "N2 extra",
    n2Extra.loadN2ExtraRuntimeQuestions(),
    readCanonical("kotoba-n2-extra.v1.json")
  );
  assertIdentityAndQuestionIntegrity(
    "N3",
    n3.loadN3RuntimeQuestions(),
    readCanonical("kotoba-n3.v1.json")
  );
  assertIdentityAndQuestionIntegrity(
    "Vocabulary",
    vocabulary.loadLegacyQuestions(),
    readCanonical("kotoba-vocabulary.v1.json")
  );
});
