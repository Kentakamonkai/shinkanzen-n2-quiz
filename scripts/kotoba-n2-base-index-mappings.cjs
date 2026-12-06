"use strict";

// N2 base has no stable legacy question ID. Its audited business key is the
// explicit question.translationIndex, preserved in canonical provenance as
// "translationIndex:N". This is deliberately separate from the ID-to-ID bridge.
const EXPECTED_COUNT = 200;

function createN2BaseTranslationIndexMappings(records) {
  if (!Array.isArray(records)) {
    throw new TypeError("Canonical N2 base records must be an array");
  }

  const byIndex = new Map();
  const canonicalIds = new Set();

  for (const record of records) {
    if (!record || record.module !== "文法N2" ||
        !record.provenance || record.provenance.sourceFile !== "data.js") {
      continue;
    }

    const sourceId = record.provenance.sourceId;
    const match = typeof sourceId === "string"
      ? /^translationIndex:(0|[1-9]\\d*)$/.exec(sourceId)
      : null;
    if (!match) {
      throw new TypeError("Malformed N2 base translationIndex provenance");
    }

    const translationIndex = Number(match[1]);
    const canonicalId = record.id;
    if (!Number.isSafeInteger(translationIndex) ||
        translationIndex < 0 || translationIndex >= EXPECTED_COUNT) {
      throw new RangeError("N2 base translationIndex is out of range: " + sourceId);
    }
    if (byIndex.has(translationIndex)) {
      throw new TypeError("Duplicate N2 base translationIndex: " + translationIndex);
    }
    if (typeof canonicalId !== "string" || !canonicalId.trim() ||
        canonicalId !== "n2-base-" + String(translationIndex + 1).padStart(3, "0")) {
      throw new TypeError("Unexpected canonical ID for " + sourceId);
    }
    if (canonicalIds.has(canonicalId)) {
      throw new TypeError("Duplicate N2 base canonical ID: " + canonicalId);
    }

    byIndex.set(translationIndex, canonicalId);
    canonicalIds.add(canonicalId);
  }

  if (byIndex.size !== EXPECTED_COUNT) {
    throw new Error("Expected 200 N2 base translationIndex mappings, received " + byIndex.size);
  }

  const entries = [];
  for (let translationIndex = 0; translationIndex < EXPECTED_COUNT; translationIndex += 1) {
    const canonicalId = byIndex.get(translationIndex);
    if (!canonicalId) {
      throw new Error("Missing N2 base translationIndex mapping: " + translationIndex);
    }
    entries.push(Object.freeze({ translationIndex, canonicalId }));
  }

  return Object.freeze(entries);
}

module.exports = { EXPECTED_COUNT, createN2BaseTranslationIndexMappings };
