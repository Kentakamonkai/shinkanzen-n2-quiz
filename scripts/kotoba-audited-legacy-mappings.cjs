"use strict";

// Build only mappings whose source identity was exhaustively audited.
// No positional, textual, translationIndex, or fuzzy matching is permitted.
const BANK_SPECS = Object.freeze([
  { key: "n2-extra", module: "文法N2", sourceFiles: ["n2-extra-questions.js"], expected: 240 },
  { key: "n3", module: "文法N3", sourceFiles: ["n3-data.js", "n3-manual-data.js"], expected: 400 },
  { key: "vocabulary", module: "語彙", sourcePrefix: "vocabulary", expected: 606 }
]);

function identifyBank(record) {
  if (!record || !record.provenance) return null;
  const sourceFile = record.provenance.sourceFile;
  return BANK_SPECS.find(spec =>
    record.module === spec.module &&
    (spec.sourceFiles ? spec.sourceFiles.includes(sourceFile) :
      typeof sourceFile === "string" && sourceFile.startsWith(spec.sourcePrefix))
  ) || null;
}

function createAuditedLegacyMappings(banks) {
  if (!Array.isArray(banks) || banks.some(bank => !Array.isArray(bank))) {
    throw new TypeError("Canonical banks must be an array of question arrays");
  }

  const counts = new Map(BANK_SPECS.map(spec => [spec.key, 0]));
  const legacyIds = new Set();
  const canonicalIds = new Set();
  const entries = [];

  for (const bank of banks) {
    for (const record of bank) {
      const spec = identifyBank(record);
      if (!spec) continue;

      const legacyId = record.provenance.sourceId;
      const canonicalId = record.id;
      if (typeof legacyId !== "string" || !legacyId.trim() ||
          typeof canonicalId !== "string" || !canonicalId.trim()) {
        throw new TypeError("Audited source and canonical IDs are required");
      }
      // The three audited builders preserve sourceId and lowercase canonical IDs.
      if (canonicalId !== legacyId.toLowerCase()) {
        throw new TypeError("Unexpected canonical ID transformation for " + legacyId);
      }
      if (legacyIds.has(legacyId)) {
        throw new TypeError("Duplicate audited legacy ID: " + legacyId);
      }
      if (canonicalIds.has(canonicalId)) {
        throw new TypeError("Duplicate audited canonical ID: " + canonicalId);
      }

      legacyIds.add(legacyId);
      canonicalIds.add(canonicalId);
      counts.set(spec.key, counts.get(spec.key) + 1);
      entries.push(Object.freeze({ legacyId, canonicalId }));
    }
  }

  for (const spec of BANK_SPECS) {
    const actual = counts.get(spec.key);
    if (actual !== spec.expected) {
      throw new Error("Expected " + spec.expected + " audited " + spec.key +
        " mappings, received " + actual);
    }
  }

  entries.sort((a, b) => a.legacyId.localeCompare(b.legacyId));
  return Object.freeze(entries);
}

module.exports = { BANK_SPECS, createAuditedLegacyMappings };
