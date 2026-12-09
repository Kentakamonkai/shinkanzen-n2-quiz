(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  if (root) root.KOTOBA_N3_CONSUMER_ADAPTER_API = api;
})(typeof window !== "undefined" ? window : globalThis, function () {
  "use strict";

  const EXPECTED_COUNT = 400;
  const ALLOWED_SOURCE_FILES = new Set(["n3-data.js", "n3-manual-data.js"]);

  function createN3ConsumerAdapter(canonicalIndex, bank) {
    if (!(canonicalIndex instanceof Map)) throw new TypeError("A canonical ID index is required");
    if (!Array.isArray(bank) || bank.length !== EXPECTED_COUNT) {
      throw new Error("Expected exactly 400 canonical N3 questions");
    }

    const seen = new Set();
    for (const record of bank) {
      if (!record || record.schemaVersion !== 1 || record.module !== "文法N3" ||
          record.kind !== "choice" || typeof record.id !== "string" ||
          !record.provenance || typeof record.provenance.sourceId !== "string" || !record.provenance.sourceId.trim() ||
          !ALLOWED_SOURCE_FILES.has(record.provenance.sourceFile) ||
          !Array.isArray(record.choices) || !record.answer ||
          typeof record.answer.choiceId !== "string") {
        throw new TypeError("Invalid canonical N3 consumer record");
      }
      if (seen.has(record.provenance.sourceId)) throw new TypeError("Duplicate N3 legacy source ID: " + record.provenance.sourceId);
      if (canonicalIndex.get(record.id) !== record) throw new Error("N3 canonical index does not reference the supplied bank record: " + record.id);
      seen.add(record.provenance.sourceId);
    }
    if (seen.size !== EXPECTED_COUNT) throw new Error("Canonical N3 identity map is incomplete");

    // N3 sessions persist shuffled choices, so resolve by exact choice text while
    // preserving the saved order and its corresponding answer index.
    const mappings = new Map(bank.map(record => [record.provenance.sourceId, record]));
    function resolveDisplay(question) {
      if (!question || typeof question !== "object" || typeof question.id !== "string") return null;
      const canonical = mappings.get(question.id);
      if (!canonical) return null;
      if (question.prompt !== canonical.source.prompt) {
        throw new Error("N3 legacy prompt does not match canonical source: " + question.id);
      }
      if (!Array.isArray(question.choices) || !Number.isInteger(question.answer) ||
          question.answer < 0 || question.answer >= question.choices.length) {
        throw new Error("N3 legacy question shape is invalid: " + question.id);
      }
      if (question.choices.length !== canonical.choices.length) {
        throw new Error("N3 legacy choice count does not match canonical source: " + question.id);
      }
      const byText = new Map();
      for (const choice of canonical.choices) {
        if (!choice || typeof choice.id !== "string" || typeof choice.text !== "string" || byText.has(choice.text)) {
          throw new Error("N3 canonical choices must have unique text: " + question.id);
        }
        byText.set(choice.text, choice);
      }
      const matched = question.choices.map(text => byText.get(text));
      if (matched.some(choice => !choice) || new Set(matched.map(choice => choice.id)).size !== matched.length) {
        throw new Error("N3 legacy choice content does not match canonical source: " + question.id);
      }
      if (matched[question.answer].id !== canonical.answer.choiceId) {
        throw new Error("N3 legacy correct answer does not match canonical source: " + question.id);
      }
      return Object.freeze({
        canonical,
        choices: Object.freeze(matched.map(choice => choice.text)),
        answer: question.answer
      });
    }

    function resolve(question) {
      const resolved = resolveDisplay(question);
      return resolved ? resolved.canonical : null;
    }

    function toDisplayQuestion(question) {
      const resolved = resolveDisplay(question);
      if (!resolved) return null;
      return Object.freeze({
        canonicalId: resolved.canonical.id,
        prompt: resolved.canonical.source.prompt,
        choices: resolved.choices,
        answer: resolved.answer
      });
    }

    return Object.freeze({ resolve, toDisplayQuestion, size: seen.size });
  }

  return Object.freeze({ EXPECTED_COUNT, createN3ConsumerAdapter });
});
