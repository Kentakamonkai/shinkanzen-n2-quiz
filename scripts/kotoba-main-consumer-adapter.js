(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  if (root) root.KOTOBA_MAIN_CONSUMER_ADAPTER_API = api;
})(typeof window !== "undefined" ? window : globalThis, function () {
  "use strict";

  const EXPECTED_BASE_COUNT = 200;
  const EXPECTED_EXTRA_COUNT = 240;

  function requireChoiceQuestion(record, sourceFile) {
    if (!record || record.schemaVersion !== 1 || record.module !== "文法N2" ||
        record.kind !== "choice" || !record.provenance ||
        record.provenance.sourceFile !== sourceFile ||
        !Array.isArray(record.choices) || !record.answer ||
        typeof record.answer.choiceId !== "string") {
      throw new TypeError("Invalid canonical N2 consumer record from " + sourceFile);
    }
  }

  function createMainConsumerAdapter(canonicalIndex, banks, legacyAdapterApi) {
    if (!(canonicalIndex instanceof Map)) throw new TypeError("A canonical ID index is required");
    if (!Array.isArray(banks) || banks.length < 2 ||
        !Array.isArray(banks[0]) || !Array.isArray(banks[1])) {
      throw new TypeError("Canonical N2 base and extra banks are required");
    }
    if (!legacyAdapterApi || typeof legacyAdapterApi.createLegacyQuestionAdapter !== "function") {
      throw new TypeError("The canonical legacy question adapter API is required");
    }
    if (banks[0].length !== EXPECTED_BASE_COUNT || banks[1].length !== EXPECTED_EXTRA_COUNT) {
      throw new Error("Expected 200 N2 base and 240 N2 extra canonical records");
    }

    const entries = [];
    const seenKeys = new Set();

    for (const record of banks[0]) {
      requireChoiceQuestion(record, "data.js");
      const sourceId = record.provenance.sourceId;
      const match = typeof sourceId === "string"
        ? /^translationIndex:(0|[1-9]\d*)$/.exec(sourceId)
        : null;
      if (!match) throw new TypeError("N2 base record is missing explicit translationIndex provenance");
      const index = Number(match[1]);
      if (!Number.isSafeInteger(index) || index < 0 || index >= EXPECTED_BASE_COUNT) {
        throw new RangeError("N2 base translationIndex is out of range: " + sourceId);
      }
      const legacyKey = sourceId;
      if (seenKeys.has(legacyKey)) throw new TypeError("Duplicate N2 legacy key: " + legacyKey);
      seenKeys.add(legacyKey);
      entries.push({
        legacyKey,
        canonicalId: record.id,
        choiceIdsByLegacyIndex: record.choices.map(choice => choice.id)
      });
    }

    for (const record of banks[1]) {
      requireChoiceQuestion(record, "n2-extra-questions.js");
      const sourceId = record.provenance.sourceId;
      if (typeof sourceId !== "string" || sourceId !== record.id || !sourceId.startsWith("n2-extra-")) {
        throw new TypeError("N2 extra record is missing its explicit legacy question ID");
      }
      if (seenKeys.has(sourceId)) throw new TypeError("Duplicate N2 legacy key: " + sourceId);
      seenKeys.add(sourceId);
      entries.push({
        legacyKey: sourceId,
        canonicalId: record.id,
        choiceIdsByLegacyIndex: record.choices.map(choice => choice.id)
      });
    }

    const adapter = legacyAdapterApi.createLegacyQuestionAdapter(canonicalIndex, entries);
    if (adapter.size !== EXPECTED_BASE_COUNT + EXPECTED_EXTRA_COUNT) {
      throw new Error("N2 canonical adapter must contain exactly 440 explicit mappings");
    }

    function legacyKeyFor(question) {
      if (!question || typeof question !== "object") return null;
      if (typeof question.id === "string" && question.id.startsWith("n2-extra-")) return question.id;
      if (typeof question.id === "string" && question.id.startsWith("mix-n2-n2-extra-")) {
        return question.id.slice("mix-n2-".length);
      }
      if (Number.isInteger(question.translationIndex) &&
          question.translationIndex >= 0 && question.translationIndex < EXPECTED_BASE_COUNT) {
        return "translationIndex:" + question.translationIndex;
      }
      return null;
    }

    function resolve(question) {
      const key = legacyKeyFor(question);
      return key ? adapter.resolve(question, key) : null;
    }

    function toDisplayQuestion(question) {
      const canonical = resolve(question);
      if (!canonical) return null;
      const choices = canonical.choices.map(choice => choice.text);
      const answer = canonical.choices.findIndex(choice => choice.id === canonical.answer.choiceId);
      if (answer < 0) throw new Error("Canonical N2 answer references an unknown choice: " + canonical.id);
      return Object.freeze({
        canonicalId: canonical.id,
        prompt: canonical.source.prompt,
        choices: Object.freeze(choices),
        answer
      });
    }

    return Object.freeze({
      resolve,
      toDisplayQuestion,
      size: adapter.size
    });
  }

  return Object.freeze({
    EXPECTED_BASE_COUNT,
    EXPECTED_EXTRA_COUNT,
    createMainConsumerAdapter
  });
});
