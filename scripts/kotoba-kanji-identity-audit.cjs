"use strict";

const { hash64, loadLegacyRows, buildKanjiCanonical } = require("./build-kanji-canonical.cjs");

function signatureOf(row) {
  return JSON.stringify([row.step, row.number, row.kanji, row.word, row.reading, row.example]);
}

function buildKanjiIdentityAudit(rows = loadLegacyRows(), canonicalRecords = buildKanjiCanonical(rows)) {
  if (!Array.isArray(rows) || rows.length !== 773) {
    throw new Error("Kanji identity audit requires exactly 773 legacy rows");
  }
  if (!Array.isArray(canonicalRecords) || canonicalRecords.length !== 773) {
    throw new Error("Kanji identity audit requires exactly 773 canonical records");
  }

  const signatures = new Map();
  const hashes = new Map();
  const legacyBySignature = new Map();
  for (const row of rows) {
    const signature = signatureOf(row);
    if (legacyBySignature.has(signature)) {
      throw new Error("Duplicate legacy kanji signature: " + row.word);
    }
    legacyBySignature.set(signature, row);
    const hash = hash64(signature);
    const previous = hashes.get(hash);
    if (previous !== undefined && previous !== signature) {
      throw new Error("FNV-1a 64-bit collision detected: " + hash);
    }
    hashes.set(hash, signature);
    signatures.set(signature, { hash, row });
  }

  const canonicalById = new Map();
  const canonicalBySignature = new Map();
  for (const record of canonicalRecords) {
    if (canonicalById.has(record.id)) throw new Error("Duplicate canonical kanji ID: " + record.id);
    canonicalById.set(record.id, record);
    const signature = JSON.stringify([
      record.step, record.number, record.kanji, record.word, record.reading, record.source?.explanation
    ]);
    if (canonicalBySignature.has(signature)) {
      throw new Error("Duplicate canonical kanji signature: " + record.word);
    }
    canonicalBySignature.set(signature, record);
  }

  if (canonicalBySignature.size !== signatures.size) {
    throw new Error("Legacy/canonical kanji signature inventory mismatch");
  }

  const mappings = [];
  for (const [signature, { hash, row }] of signatures) {
    const record = canonicalBySignature.get(signature);
    if (!record) throw new Error("Missing canonical record for legacy kanji row: " + row.word);
    const expectedId = "kanji-step" + row.step + "-n" + row.number + "-" + hash;
    if (record.id !== expectedId || record.provenance?.sourceId !== "legacy-" + hash) {
      throw new Error("Canonical identity does not match exact legacy signature: " + row.word);
    }
    if (record.provenance?.sourceFile !== row.sourceFile ||
        record.module !== "漢字" || record.kind !== "flashcard" ||
        record.source?.language !== "ja" || record.source?.prompt !== row.word ||
        record.answer?.text !== row.word || record.word !== row.word ||
        record.kanji !== row.kanji || record.reading !== row.reading ||
        record.step !== row.step || record.number !== row.number ||
        record.source?.explanation !== row.example) {
      throw new Error("Canonical fields differ from exact legacy row: " + row.word);
    }
    const expectedTranslations = Object.fromEntries(
      Object.entries(row.translations || {})
        .filter(([locale, value]) => typeof value === "string" && value.trim())
        .map(([locale, value]) => [locale, value])
    );
    const actualTranslations = Object.fromEntries(
      Object.entries(record.translations || {}).map(([locale, value]) => [locale, value.explanation])
    );
    if (JSON.stringify(actualTranslations) !== JSON.stringify(expectedTranslations)) {
      throw new Error("Canonical translations differ from legacy row: " + row.word);
    }
    mappings.push(Object.freeze({
      sourceFile: row.sourceFile,
      sourceSignature: signature,
      sourceHash: hash,
      legacyKey: "legacy-" + hash,
      canonicalId: record.id
    }));
  }

  if (canonicalBySignature.size !== signatures.size || canonicalById.size !== 773 ||
      new Set(mappings.map(item => item.legacyKey)).size !== 773 ||
      new Set(mappings.map(item => item.canonicalId)).size !== 773) {
    throw new Error("Kanji identity audit is not one-to-one");
  }

  return Object.freeze(mappings.sort((a, b) => a.canonicalId.localeCompare(b.canonicalId)));
}

module.exports = { signatureOf, buildKanjiIdentityAudit };
