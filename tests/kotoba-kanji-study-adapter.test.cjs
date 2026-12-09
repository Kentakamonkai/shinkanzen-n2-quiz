"use strict";
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { test } = require("node:test");
const { indexCanonicalBanks } = require("../scripts/kotoba-canonical-runtime.js");
const { loadLegacyRows } = require("../scripts/build-kanji-canonical.cjs");
const { buildKanjiIdentityAudit } = require("../scripts/kotoba-kanji-identity-audit.cjs");
const { createKanjiStudyAdapter } = require("../scripts/kotoba-kanji-study-adapter.js");
const ROOT = path.resolve(__dirname, "..");
const BANK_FILES = ["kotoba-n2-base.v1.json","kotoba-n2-extra.v1.json","kotoba-n3.v1.json","kotoba-vocabulary.v1.json","kotoba-kanji.v1.json","kotoba-theme-betsu.v1.json"];
function loadBanks() { return BANK_FILES.map(file => JSON.parse(fs.readFileSync(path.join(ROOT, "data", file), "utf8"))); }

test("the browser kanji adapter resolves all 773 rows by audited content-derived identity", () => {
  const rows = loadLegacyRows(), banks = loadBanks(), index = indexCanonicalBanks(banks), bank = banks[4];
  const adapter = createKanjiStudyAdapter(index, bank), audit = buildKanjiIdentityAudit(rows, bank);
  const auditedByKey = new Map(audit.map(item => [item.legacyKey, item.canonicalId]));
  assert.equal(adapter.size, 773); assert.equal(rows.length, 773);
  for (const row of rows) {
    const canonical = adapter.resolve(row); assert.ok(canonical, "canonical record resolves for " + row.word);
    assert.equal(canonical.id, auditedByKey.get("legacy-" + adapter.hash64(adapter.signatureOf(row))));
    assert.equal(canonical.source.prompt, row.word); assert.equal(canonical.source.explanation, row.example);
    assert.equal(canonical.reading, row.reading); assert.equal(canonical.kanji, row.kanji);
    assert.equal(canonical.step, row.step); assert.equal(canonical.number, row.number);
  }
});

test("display projection preserves existing local progress and saved-session keys", () => {
  const rows = loadLegacyRows(), banks = loadBanks(), index = indexCanonicalBanks(banks);
  const adapter = createKanjiStudyAdapter(index, banks[4]);
  rows.forEach((row, position) => { row.__studyId = "kanji-row-" + position; });
  const before = rows.map(row => ({ id: row.id, studyId: row.__studyId, legacyKey: [row.step,row.number,row.word,row.example].join("|") }));
  const projected = rows.map(row => adapter.toDisplayRow(row));
  assert.equal(projected.length, 773);
  projected.forEach((row, position) => {
    assert.ok(row.canonicalId); assert.equal(row.id, before[position].id);
    assert.equal(row.__studyId, before[position].studyId);
    assert.equal([row.step,row.number,row.word,row.example].join("|"), before[position].legacyKey);
  });
  assert.equal(new Set(projected.map(row => row.__studyId)).size, 773);
});

test("unknown or modified legacy kanji rows fail closed without fuzzy or positional matching", () => {
  const rows = loadLegacyRows(), banks = loadBanks(), index = indexCanonicalBanks(banks);
  const adapter = createKanjiStudyAdapter(index, banks[4]);
  assert.equal(adapter.resolve({ ...rows[0], example: rows[0].example + "改" }), null);
  assert.equal(adapter.resolve({ ...rows[0], word: rows[0].word + "改" }), null);
  assert.equal(adapter.resolve({ step: 1, number: 1, kanji: "危", word: "危険" }), null);
  assert.equal(adapter.resolve({ ...rows[0], reading: rows[0].reading + "あ" }), null);
  assert.equal(rows.length, 773);
});

test("the kanji adapter rejects incomplete, duplicate and wrong-bank canonical inputs", () => {
  const banks = loadBanks(), index = indexCanonicalBanks(banks);
  assert.throws(() => createKanjiStudyAdapter(index, banks[4].slice(1)), /773/);
  assert.throws(() => createKanjiStudyAdapter(index, [...banks[4], banks[4][0]]), /773/);
  const wrongBank = banks[4].map(record => ({ ...record, module: "語彙" }));
  const wrongIndex = indexCanonicalBanks([wrongBank]);
  assert.throws(() => createKanjiStudyAdapter(wrongIndex, wrongBank), /Invalid canonical kanji/);
});
