"use strict";

const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { test } = require("node:test");
const { loadLegacyRows, buildKanjiCanonical } = require("../scripts/build-kanji-canonical.cjs");
const { buildKanjiIdentityAudit, signatureOf } = require("../scripts/kotoba-kanji-identity-audit.cjs");

const CANONICAL_PATH = path.join(__dirname, "..", "data", "kotoba-kanji.v1.json");
const canonical = JSON.parse(fs.readFileSync(CANONICAL_PATH, "utf8"));

test("kanji identity audit proves a one-to-one exact-signature mapping for all 773 rows", () => {
  const rows = loadLegacyRows();
  const mappings = buildKanjiIdentityAudit(rows, canonical);
  assert.equal(rows.length, 773);
  assert.equal(mappings.length, 773);
  assert.equal(new Set(mappings.map(item => item.legacyKey)).size, 773);
  assert.equal(new Set(mappings.map(item => item.canonicalId)).size, 773);
  assert.equal(mappings.filter(item => item.sourceFile === "kanji-study-data.js").length, 35);
  assert.equal(mappings.filter(item => item.sourceFile === "kanji-study-data-1-90.js").length, 268);
  assert.equal(mappings.filter(item => item.sourceFile === "kanji-study-data-91-190.js").length, 319);
  assert.equal(mappings.filter(item => item.sourceFile === "kanji-study-data-191-250.js").length, 151);
});

test("identity resolution is independent of source and canonical array order", () => {
  const rows = loadLegacyRows().reverse();
  const records = buildKanjiCanonical(rows).reverse();
  const mappings = buildKanjiIdentityAudit(rows, records);
  assert.equal(mappings.length, 773);
  for (const mapping of mappings) {
    const record = records.find(item => item.id === mapping.canonicalId);
    assert.ok(record);
    assert.equal(record.provenance.sourceId, mapping.legacyKey);
  }
});

test("all source signatures are unique, including repeated word/reading pairs with distinct examples", () => {
  const rows = loadLegacyRows();
  const signatures = rows.map(signatureOf);
  assert.equal(new Set(signatures).size, 773);
  const pairs = new Map();
  for (const row of rows) {
    const key = JSON.stringify([row.step, row.number, row.kanji, row.word, row.reading]);
    pairs.set(key, (pairs.get(key) || 0) + 1);
  }
  assert.equal([...pairs.values()].filter(count => count > 1).length, 12);
});

test("identity audit fails closed for missing, duplicate, mismatched, or altered canonical records", () => {
  const rows = loadLegacyRows();
  assert.throws(() => buildKanjiIdentityAudit(rows.slice(1), canonical), /exactly 773/);
  assert.throws(() => buildKanjiIdentityAudit(rows, canonical.slice(1)), /exactly 773/);
  const duplicate = canonical.slice();
  duplicate[1] = duplicate[0];
  assert.throws(() => buildKanjiIdentityAudit(rows, duplicate), /Duplicate canonical kanji ID/);
  const altered = canonical.map(item => ({ ...item }));
  altered[0] = { ...altered[0], word: altered[0].word + "X" };
  assert.throws(() => buildKanjiIdentityAudit(rows, altered), /signature inventory mismatch|Missing canonical record/);
  const alteredSource = canonical.map(item => ({ ...item }));
  alteredSource[0] = { ...alteredSource[0], source: { ...alteredSource[0].source, explanation: "改変" } };
  assert.throws(() => buildKanjiIdentityAudit(rows, alteredSource), /signature inventory mismatch|Missing canonical record/);
});

test("the sole Spanish example remains attached to 消費 and stays needs_review", () => {
  const translated = canonical.filter(record => Object.keys(record.translations || {}).length);
  assert.equal(translated.length, 1);
  assert.equal(translated[0].word, "消費");
  assert.deepEqual(Object.keys(translated[0].translations), ["es"]);
  assert.equal(translated[0].translations.es.status, "needs_review");
  assert.equal(canonical.filter(record => record.translations?.fr).length, 0);
});
