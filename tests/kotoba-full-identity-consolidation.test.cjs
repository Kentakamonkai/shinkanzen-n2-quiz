"use strict";
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { test } = require("node:test");
const ROOT = path.resolve(__dirname, "..");
const readBank = name => JSON.parse(fs.readFileSync(path.join(ROOT, "data", name), "utf8"));
const banks = {
  n2Base: readBank("kotoba-n2-base.v1.json"),
  n2Extra: readBank("kotoba-n2-extra.v1.json"),
  n3: readBank("kotoba-n3.v1.json"),
  vocabulary: readBank("kotoba-vocabulary.v1.json"),
  kanji: readBank("kotoba-kanji.v1.json"),
  themeBetsu: readBank("kotoba-theme-betsu.v1.json")
};
const { indexCanonicalBanks } = require("../scripts/kotoba-canonical-runtime.js");
const { createLegacyBridge } = require("../scripts/kotoba-canonical-legacy-bridge.js");
const { createAuditedLegacyMappings } = require("../scripts/kotoba-audited-legacy-mappings.cjs");
const { createN2BaseTranslationIndexMappings } = require("../scripts/kotoba-n2-base-index-mappings.cjs");
const { buildKanjiIdentityAudit } = require("../scripts/kotoba-kanji-identity-audit.cjs");
const { auditThemeBetsuIdentity } = require("../scripts/kotoba-theme-betsu-identity-audit.cjs");
const { validateQuestionCollection } = require("../scripts/kotoba-question-validator.cjs");

test("KOToba-01 consolidated identity inventory covers all six canonical banks", () => {
  const expected = { n2Base: 200, n2Extra: 240, n3: 400, vocabulary: 606, kanji: 773, themeBetsu: 381 };
  for (const [key, count] of Object.entries(expected)) {
    assert.equal(banks[key].length, count, key);
    assert.deepEqual(validateQuestionCollection(banks[key]), [], key + " schema validation");
  }
  const total = Object.values(banks).reduce((sum, bank) => sum + bank.length, 0);
  assert.equal(total, 2600);
  const index = indexCanonicalBanks(Object.values(banks));
  assert.equal(index.size, 2600);
  assert.equal(new Set([...index.keys()]).size, 2600);
});

test("all legacy ID and kanji content-hash identities resolve through the explicit bridge", () => {
  const index = indexCanonicalBanks(Object.values(banks));
  const legacyIdMappings = createAuditedLegacyMappings([banks.n2Extra, banks.n3, banks.vocabulary]);
  assert.equal(legacyIdMappings.length, 1246);
  const kanjiMappings = buildKanjiIdentityAudit(undefined, banks.kanji);
  assert.equal(kanjiMappings.length, 773);
  const bridgeEntries = [
    ...legacyIdMappings,
    ...kanjiMappings.map(item => ({ legacyId: item.legacyKey, canonicalId: item.canonicalId }))
  ];
  assert.equal(bridgeEntries.length, 2019);
  const bridge = createLegacyBridge(index, bridgeEntries);
  assert.equal(bridge.size, 2019);
  for (const entry of bridgeEntries) {
    assert.equal(bridge.resolveId(entry.legacyId), entry.canonicalId);
    assert.equal(bridge.resolveQuestion(entry.legacyId).id, entry.canonicalId);
  }
  assert.equal(bridge.resolveId("unmapped-legacy-question"), null);
});

test("N2 base keeps its separate explicit translationIndex mapping", () => {
  const mappings = createN2BaseTranslationIndexMappings(banks.n2Base);
  assert.equal(mappings.length, 200);
  for (const mapping of mappings) {
    const record = banks.n2Base.find(item => item.id === mapping.canonicalId);
    assert.ok(record);
    assert.equal(record.provenance.sourceId, "translationIndex:" + mapping.translationIndex);
  }
});

test("theme-betsu keeps its 381 exact content identities separate from legacy ID mappings", () => {
  const report = auditThemeBetsuIdentity({ records: banks.themeBetsu });
  assert.equal(report.total, 381);
  assert.deepEqual(report.counts, { vocabulary: 179, grammar: 73, kanji: 129 });
  assert.equal(report.mappings.length, 381);
  assert.equal(report.runtimeKeyCollisions.length, 6);
  assert.equal(report.frenchNeedsReviewQuestions, 252);
  assert.equal(report.frenchSourceGlosses, 210);
});
