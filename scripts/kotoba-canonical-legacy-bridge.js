(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  if (root) root.KOTOBA_CANONICAL_LEGACY_BRIDGE = api;
})(typeof window !== "undefined" ? window : globalThis, function () {
  "use strict";

  // The bridge deliberately accepts only authored ID pairs. It never derives
  // an association from array positions, question text, or translationIndex.
  function createLegacyBridge(canonicalIndex, entries) {
    if (!(canonicalIndex instanceof Map)) throw new TypeError("A canonical ID index is required");
    if (!Array.isArray(entries)) throw new TypeError("Explicit legacy mappings must be an array");
    const byLegacyId = new Map();
    for (const entry of entries) {
      if (!entry || typeof entry.legacyId !== "string" || !entry.legacyId.trim() ||
          typeof entry.canonicalId !== "string" || !entry.canonicalId.trim()) {
        throw new TypeError("Each legacy mapping requires legacyId and canonicalId");
      }
      if (byLegacyId.has(entry.legacyId)) {
        throw new TypeError("Duplicate legacy question ID: " + entry.legacyId);
      }
      if (!canonicalIndex.has(entry.canonicalId)) {
        throw new TypeError("Unknown canonical question ID: " + entry.canonicalId);
      }
      byLegacyId.set(entry.legacyId, entry.canonicalId);
    }
    return Object.freeze({
      resolveId(legacyId) {
        if (typeof legacyId !== "string" || !legacyId.trim()) return null;
        return byLegacyId.get(legacyId) || null;
      },
      resolveQuestion(legacyId) {
        const canonicalId = this.resolveId(legacyId);
        return canonicalId ? canonicalIndex.get(canonicalId) || null : null;
      },
      size: byLegacyId.size
    });
  }

  return Object.freeze({ createLegacyBridge });
});
