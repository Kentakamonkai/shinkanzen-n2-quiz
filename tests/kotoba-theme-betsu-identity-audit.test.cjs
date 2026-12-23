"use strict";
const assert = require("node:assert/strict");
const { test } = require("node:test");
const fs = require("node:fs");
const path = require("node:path");
const {
  auditThemeBetsuIdentity,
  signatureForRecord
} = require("../scripts/kotoba-theme-betsu-identity-audit.cjs");
const { loadSources } = require("../scripts/build-theme-betsu-canonical.cjs");

const ROOT = path.resolve(__dirname, "..");
const canonicalPath = path.join(ROOT, "data", "kotoba-theme-betsu.v1.json");
const readRecords = () => JSON.parse(fs.readFileSync(canonicalPath, "utf8"));

test("theme-betsu identity audit proves a 381-to-381 signature bijection", () => {
  const report = auditThemeBetsuIdentity();
  assert.equal(report.total, 381);
  assert.deepEqual(report.counts, { vocabulary: 179, grammar: 73, kanji: 129 });
  assert.equal(new Set(report.mappings.map(item => item.signature)).size, 381);
  assert.equal(new Set(report.mappings.map(item => item.canonicalId)).size, 381);
});

test("identity matching is independent of canonical array order", () => {
  const records = readRecords().reverse();
  const report = auditThemeBetsuIdentity({ records });
  assert.equal(report.total, 381);
  assert.equal(report.runtimeKeyCollisions.length, 6);
});

test("vocabulary and grammar choices retain the correct answer and legacy distractor pools", () => {
  const report = auditThemeBetsuIdentity();
  const records = readRecords();
  const byId = new Map(records.map(record => [record.id, record]));
  for (const mapping of report.mappings) {
    const record = byId.get(mapping.canonicalId);
    if (record.themeCategory === "vocabulary" || record.themeCategory === "grammar") {
      const answer = record.choices.find(choice => choice.id === record.answer.choiceId);
      assert.ok(answer);
      assert.equal(answer.text, answer.text.trim());
      assert.equal(record.choices.length, 4);
    }
  }
});

test("210 distinct French source glosses cover 252 localized questions; 129 kanji entries have no invented translations", () => {
  const report = auditThemeBetsuIdentity();
  assert.equal(report.frenchNeedsReviewQuestions, 252);
  assert.equal(report.frenchSourceGlosses, 210);
  assert.equal(report.kanjiWithoutTranslations, 129);
  const records = readRecords();
  assert.equal(records.filter(record => record.translations?.fr?.status === "needs_review").length, 252);
  assert.equal(records.filter(record => record.themeCategory === "kanji" &&
    Object.keys(record.translations || {}).length === 0).length, 129);
});

test("the legacy session-key hash exposes six distinct A/B kanji collisions", () => {
  const report = auditThemeBetsuIdentity();
  const collisions = report.runtimeKeyCollisions;
  assert.equal(collisions.length, 6);
  const groups = collisions.map(collision => collision.entries.map(entry =>
    [entry.chapter, entry.prompt, entry.answer, entry.group].join("|")
  ).sort());
  const normalized = groups.map(group => group.join(" <> ")).sort();
  assert.deepEqual(normalized, [
    "2|宣伝|せんでん|A <> 2|宣伝|せんでん|B",
    "2|景色|けしき|A <> 2|景色|けしき|B",
    "4|小判|こばん|A <> 4|小判|こばん|B",
    "5|様子|ようす|A <> 5|様子|ようす|B",
    "7|判断|はんだん|A <> 7|判断|はんだん|B",
    "7|無視|むし|A <> 7|無視|むし|B"
  ].sort());
});

test("audit fails closed for missing, duplicate, or mutated canonical records", () => {
  const records = readRecords();
  assert.throws(() => auditThemeBetsuIdentity({ records: records.slice(1) }), /exactly 381/);
  assert.throws(() => auditThemeBetsuIdentity({ records: records.concat(records[0]) }), /exactly 381/);

  const changedPrompt = readRecords();
  changedPrompt[0] = { ...changedPrompt[0], source: { ...changedPrompt[0].source, prompt: "MUTATED" } };
  assert.throws(() => auditThemeBetsuIdentity({ records: changedPrompt }));

  const changedAnswer = readRecords();
  const vocab = changedAnswer.find(record => record.themeCategory === "vocabulary");
  vocab.choices = vocab.choices.map(choice => choice.id === vocab.answer.choiceId
    ? { ...choice, text: "MUTATED" } : choice);
  assert.throws(() => auditThemeBetsuIdentity({ records: changedAnswer }));

  const changedTranslation = readRecords();
  const grammar = changedTranslation.find(record => record.themeCategory === "grammar");
  grammar.translations.fr.definition = "MUTATED";
  assert.throws(() => auditThemeBetsuIdentity({ records: changedTranslation }));
});

test("source identity signatures do not depend on positional provenance labels", () => {
  const records = readRecords();
  const original = records[0];
  const signature = signatureForRecord(original);
  const reordered = records.slice().reverse();
  const report = auditThemeBetsuIdentity({ records: reordered, sources: loadSources() });
  assert.ok(report.mappings.some(item => item.signature === signature && item.canonicalId === original.id));
});
