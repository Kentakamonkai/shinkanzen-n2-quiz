(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  if (root) root.KOTOBA_N3_CONSUMER_ADAPTER_API = api;
})(typeof window !== "undefined" ? window : globalThis, function () {
  "use strict";

  const EXPECTED_COUNT = 400;
  const ALLOWED_SOURCE_FILES = new Set(["n3-data.js", "n3-manual-data.js"]);

  function createN3ConsumerAdapter(canonicalIndex, bank, legacyAdapterApi) {
    if (!(canonicalIndex instanceof Map)) throw new TypeError("A canonical ID index is required");
    if (!Array.isArray(bank) || bank.length !== EXPECTED_COUNT) {
      throw new Error("Expected exactly 400 canonical N3 questions");
    }
    if (!legacyAdapterApi || typeof legacyAdapterApi.createLegacyQuestionAdapter !== "function") {
      throw new TypeError("The canonical legacy question adapter API is required");
    }

    const entries = [];
    const seen = new Set();
    for (const record of bank) {
      if (!record || record.schemaVersion !== 1 || record.module !== "文法N3" ||
          record.kind !== "choice" || typeof record.id !== "string" ||
          !record.provenance || record.provenance.sourceId !== record.id ||
          !ALLOWED_SOURCE_FILES.has(record.provenance.sourceFile) ||
          !Array.isArray(record.choices) || !record.answer ||
          typeof record.answer.choiceId !== "string") {
        throw new TypeError("Invalid canonical N3 consumer record");
      }
      if (seen.has(record.id)) throw new TypeError("Duplicate canonical N3 question ID: " + record.id);
      seen.add(record.id);
      entries.push({
        legacyKey: record.id,
        canonicalId: record.id,
        choiceIdsByLegacyIndex: record.choices.map(choice => choice.id)
      });
    }
    if (seen.size !== EXPECTED_COUNT) throw new Error("Canonical N3 identity map is incomplete");

    // The shared adapter validates Japanese prompt, choice content/order and answer.
    // N3 sessions can persist a shuffled choice order, so resolve against the saved
    // exact choice strings first and then validate using a temporary canonical order.
    const canonicalChoicesById = new Map(bank.map(record => [record.id, record.choices]));
    const mappings = new Map(bank.map(record => [record.id, record]));
    function resolve(question) {
      if (!question || typeof question !== "object" || typeof question.id !== "string") return null;
      const canonical = mappings.get(question.id);
      if (!canonical) return null;
      if (question.prompt !== canonical.source.prompt || !Array.isArray(question.choices) ||
          !Number.isInteger(question.answer) || question.answer < 0 ||
          question.answer >= question.choices.length) {
        throw new Error("N3 legacy question shape does not match canonical source: " + question.id);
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
      return canonical;
    }

    function toDisplayQuestion(question) {
      const canonical = resolve(question);
      if (!canonical) return null;
      return Object.freeze({
        canonicalId: canonical.id,
        prompt: canonical.source.prompt,
        choices: Object.freeze(question.choices.slice()),
        answer: question.answer
      });
    }

    return Object.freeze({ resolve, toDisplayQuestion, size: seen.size });
  }

  return Object.freeze({ EXPECTED_COUNT, createN3ConsumerAdapter });
});
