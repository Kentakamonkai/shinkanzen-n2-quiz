(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  if (root) root.KOTOBA_KANJI_STUDY_ADAPTER_API = api;
})(typeof window !== "undefined" ? window : globalThis, function () {
  "use strict";

  const EXPECTED_COUNT = 773;
  const ALLOWED_SOURCE_FILES = new Set(["kanji-study-data.js", "kanji-study-data-1-90.js", "kanji-study-data-91-190.js", "kanji-study-data-191-250.js"]);
  function signatureOf(row) { return JSON.stringify([row.step, row.number, row.kanji, row.word, row.reading, row.example]); }
  function hash64(value) {
    let hash = 14695981039346656037n;
    const mask = (1n << 64n) - 1n;
    for (let index = 0; index < value.length; index++) {
      hash ^= BigInt(value.charCodeAt(index));
      hash = (hash * 1099511628211n) & mask;
    }
    return hash.toString(16).padStart(16, "0");
  }

  function createKanjiStudyAdapter(canonicalIndex, bank) {
    if (!(canonicalIndex instanceof Map)) throw new TypeError("A canonical ID index is required");
    if (!Array.isArray(bank) || bank.length !== EXPECTED_COUNT) throw new Error("Expected exactly 773 canonical kanji flashcards");
    const bySourceId = new Map();
    for (const record of bank) {
      if (!record || record.schemaVersion !== 1 || record.module !== "漢字" || record.kind !== "flashcard" ||
          typeof record.id !== "string" || !record.provenance || typeof record.provenance.sourceId !== "string" ||
          !record.provenance.sourceId.trim() || !ALLOWED_SOURCE_FILES.has(record.provenance.sourceFile) ||
          !record.source || record.source.language !== "ja" || typeof record.source.prompt !== "string" ||
          typeof record.source.explanation !== "string" || typeof record.word !== "string" ||
          typeof record.reading !== "string" || typeof record.kanji !== "string" ||
          !record.answer || record.answer.text !== record.word) throw new TypeError("Invalid canonical kanji flashcard record");
      if (canonicalIndex.get(record.id) !== record) throw new Error("Canonical index does not reference the supplied kanji record: " + record.id);
      if (bySourceId.has(record.provenance.sourceId)) throw new TypeError("Duplicate kanji legacy source ID: " + record.provenance.sourceId);
      bySourceId.set(record.provenance.sourceId, record);
    }
    if (bySourceId.size !== EXPECTED_COUNT) throw new Error("Canonical kanji identity map is incomplete");

    function resolve(row) {
      if (!row || typeof row !== "object") return null;
      for (const field of ["step", "number", "kanji", "word", "reading", "example"]) if (row[field] === undefined || row[field] === null) return null;
      const sourceId = "legacy-" + hash64(signatureOf(row));
      const canonical = bySourceId.get(sourceId);
      if (!canonical) return null;
      if (canonical.step !== row.step || canonical.number !== row.number || canonical.kanji !== row.kanji ||
          canonical.word !== row.word || canonical.reading !== row.reading || canonical.source.prompt !== row.word ||
          canonical.answer.text !== row.word || canonical.source.explanation !== row.example) {
        throw new Error("Legacy kanji row does not match its canonical source: " + sourceId);
      }
      return canonical;
    }

    function toDisplayRow(row) {
      const canonical = resolve(row);
      if (!canonical) return null;
      // Keep the old progress/session identity fields untouched.
      return Object.freeze({ ...row, canonicalId: canonical.id, kanji: canonical.kanji, word: canonical.word,
        reading: canonical.reading, example: canonical.source.explanation, step: canonical.step, number: canonical.number });
    }
    return Object.freeze({ resolve, toDisplayRow, size: bySourceId.size });
  }
  return Object.freeze({ EXPECTED_COUNT, signatureOf, hash64, createKanjiStudyAdapter });
});
