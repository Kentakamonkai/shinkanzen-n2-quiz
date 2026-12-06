"use strict";

const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { test } = require("node:test");
const { indexCanonicalBanks } = require("../scripts/kotoba-canonical-runtime.js");
const { createLegacyBridge } = require("../scripts/kotoba-canonical-legacy-bridge.js");
const { createAuditedLegacyMappings } = require("../scripts/kotoba-audited-legacy-mappings.cjs");

const ROOT = path.resolve(__dirname, "..");
const BANK_FILES = [
  "kotoba-n2-base.v1.json",
  "kotoba-n2-extra.v1.json",
  "kotoba-n3.v1.json",
  "kotoba-vocabulary.v1.json",
  "kotoba-kanji.v1.json",
  "kotoba-theme-betsu.v1.json"
];

function loadBanks() {
  return BANK_FILES.map(file =>
    JSON.parse(fs.readFileSync(path.join(ROOT, "data", file), "utf8"))
  );
}

test("audited N2 extra, N3 and vocabulary mappings resolve only their exact legacy IDs", () => {
  const banks = loadBanks();
  const canonicalIndex = indexCanonicalBanks(banks);
  const entries = createAuditedLegacyMappings(banks);
  const bridge = createLegacyBridge(canonicalIndex, entries);

  assert.equal(entries.length, 1246);
  assert.equal(bridge.size, 1246);

  for (const entry of entries) {
    assert.equal(bridge.resolveId(entry.legacyId), entry.canonicalId);
    const question = bridge.resolveQuestion(entry.legacyId);
    assert.ok(question);
    assert.equal(question.id, entry.canonicalId);
    assert.equal(question.provenance.sourceId, entry.legacyId);
  }

  assert.equal(bridge.resolveId("unknown-legacy-question"), null);
  assert.equal(bridge.resolveQuestion("unknown-legacy-question"), null);
});

test("audited mapping builder fails closed when a candidate bank is incomplete", () => {
  const banks = loadBanks();
  const n2ExtraIndex = BANK_FILES.indexOf("kotoba-n2-extra.v1.json");
  banks[n2ExtraIndex] = banks[n2ExtraIndex].slice(1);
  assert.throws(
    () => createAuditedLegacyMappings(banks),
    /Expected 240 audited n2-extra mappings/
  );
});
