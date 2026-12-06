(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  if (root) root.KOTOBA_CANONICAL_LEGACY_ADAPTER = api;
})(typeof window !== "undefined" ? window : globalThis, function () {
  "use strict";

  function isRecord(value) {
    return Boolean(value && typeof value === "object" && !Array.isArray(value));
  }

  function createLegacyQuestionAdapter(canonicalIndex, entries) {
    if (!(canonicalIndex instanceof Map)) throw new TypeError("A canonical ID index is required");
    if (!Array.isArray(entries)) throw new TypeError("Explicit adapter mappings must be an array");

    const byLegacyKey = new Map();
    for (const entry of entries) {
      if (!isRecord(entry) || typeof entry.legacyKey !== "string" || !entry.legacyKey.trim() ||
          typeof entry.canonicalId !== "string" || !entry.canonicalId.trim()) {
        throw new TypeError("Each adapter mapping requires legacyKey and canonicalId");
      }
      if (byLegacyKey.has(entry.legacyKey)) {
        throw new TypeError("Duplicate legacy question key: " + entry.legacyKey);
      }
      const canonicalQuestion = canonicalIndex.get(entry.canonicalId);
      if (!canonicalQuestion) throw new TypeError("Unknown canonical question ID: " + entry.canonicalId);
      if (canonicalQuestion.kind !== "choice" || !Array.isArray(canonicalQuestion.choices) ||
          !canonicalQuestion.answer || typeof canonicalQuestion.answer.choiceId !== "string") {
        throw new TypeError("Mapped canonical question must be a choice question with a choiceId answer");
      }
      if (!Array.isArray(entry.choiceIdsByLegacyIndex) ||
          entry.choiceIdsByLegacyIndex.length !== canonicalQuestion.choices.length) {
        throw new TypeError("Choice mapping must explicitly cover every legacy choice position");
      }
      const canonicalChoices = new Map(canonicalQuestion.choices.map(choice => [choice.id, choice.text]));
      const seen = new Set();
      for (const choiceId of entry.choiceIdsByLegacyIndex) {
        if (typeof choiceId !== "string" || !canonicalChoices.has(choiceId)) {
          throw new TypeError("Choice mapping references an unknown canonical choice ID");
        }
        if (seen.has(choiceId)) throw new TypeError("Duplicate canonical choice ID in legacy order");
        seen.add(choiceId);
      }
      if (!seen.has(canonicalQuestion.answer.choiceId)) {
        throw new TypeError("Legacy choice mapping omits the canonical correct answer");
      }
      byLegacyKey.set(entry.legacyKey, Object.freeze({
        legacyKey: entry.legacyKey,
        canonicalId: entry.canonicalId,
        choiceIdsByLegacyIndex: Object.freeze(entry.choiceIdsByLegacyIndex.slice())
      }));
    }

    function resolveMapping(legacyKey) {
      if (typeof legacyKey !== "string" || !legacyKey.trim()) return null;
      return byLegacyKey.get(legacyKey) || null;
    }

    function resolve(legacyQuestion, legacyKey) {
      const mapping = resolveMapping(legacyKey);
      if (!mapping) return null;
      const canonicalQuestion = canonicalIndex.get(mapping.canonicalId);
      if (!isRecord(legacyQuestion) || typeof legacyQuestion.prompt !== "string" ||
          !Array.isArray(legacyQuestion.choices) || legacyQuestion.choices.some(choice => typeof choice !== "string")) {
        throw new TypeError("Legacy question must contain a prompt and string choices");
      }
      if (legacyQuestion.prompt !== canonicalQuestion.source.prompt) {
        throw new Error("Legacy prompt does not match canonical source for " + mapping.legacyKey);
      }
      if (legacyQuestion.choices.length !== mapping.choiceIdsByLegacyIndex.length) {
        throw new Error("Legacy choice count does not match explicit mapping for " + mapping.legacyKey);
      }
      for (let index = 0; index < legacyQuestion.choices.length; index++) {
        const canonicalChoiceId = mapping.choiceIdsByLegacyIndex[index];
        const canonicalChoice = canonicalQuestion.choices.find(choice => choice.id === canonicalChoiceId);
        if (!canonicalChoice || legacyQuestion.choices[index] !== canonicalChoice.text) {
          throw new Error("Legacy choice order/content mismatch at index " + index + " for " + mapping.legacyKey);
        }
      }
      if (!Number.isInteger(legacyQuestion.answer) ||
          legacyQuestion.answer < 0 || legacyQuestion.answer >= mapping.choiceIdsByLegacyIndex.length) {
        throw new TypeError("Legacy correct answer must be a valid choice index");
      }
      if (mapping.choiceIdsByLegacyIndex[legacyQuestion.answer] !== canonicalQuestion.answer.choiceId) {
        throw new Error("Legacy correct answer does not match canonical answer for " + mapping.legacyKey);
      }
      return canonicalQuestion;
    }

    function toCanonicalAnswer(legacyQuestion, legacyKey, legacyChoiceIndex) {
      const canonicalQuestion = resolve(legacyQuestion, legacyKey);
      if (!canonicalQuestion) return null;
      if (!Number.isInteger(legacyChoiceIndex) || legacyChoiceIndex < 0 ||
          legacyChoiceIndex >= legacyQuestion.choices.length) {
        throw new RangeError("Legacy selected choice index is out of range");
      }
      const mapping = resolveMapping(legacyKey);
      return Object.freeze({
        questionId: canonicalQuestion.id,
        choiceId: mapping.choiceIdsByLegacyIndex[legacyChoiceIndex]
      });
    }

    function toLegacyChoiceIndex(canonicalId, legacyKey, canonicalChoiceId) {
      const mapping = resolveMapping(legacyKey);
      if (!mapping || mapping.canonicalId !== canonicalId) return null;
      const index = mapping.choiceIdsByLegacyIndex.indexOf(canonicalChoiceId);
      return index < 0 ? null : index;
    }

    return Object.freeze({
      resolve,
      toCanonicalAnswer,
      toLegacyChoiceIndex,
      resolveMapping,
      size: byLegacyKey.size
    });
  }

  function adaptLegacySession(session, questions, questionAdapter, legacyKeyForQuestion) {
    if (!isRecord(session)) throw new TypeError("A saved legacy session is required");
    if (!Array.isArray(session.order)) throw new TypeError("Saved session order must be an array");
    if (!Array.isArray(questions)) throw new TypeError("The exact legacy session question bank is required");
    if (!questionAdapter || typeof questionAdapter.resolve !== "function" ||
        typeof questionAdapter.toCanonicalAnswer !== "function") {
      throw new TypeError("A legacy question adapter is required");
    }
    if (typeof legacyKeyForQuestion !== "function") {
      throw new TypeError("An explicit legacy question key resolver is required");
    }
    const answers = isRecord(session.answers) ? session.answers : {};
    const entries = session.order.map((questionIndex, position) => {
      if (!Number.isInteger(questionIndex) || questionIndex < 0 || questionIndex >= questions.length) {
        throw new RangeError("Saved session order references a missing question at position " + position);
      }
      const legacyQuestion = questions[questionIndex];
      const legacyKey = legacyKeyForQuestion(legacyQuestion);
      const canonicalQuestion = questionAdapter.resolve(legacyQuestion, legacyKey);
      if (!canonicalQuestion) {
        throw new Error("No explicit canonical mapping for saved session position " + position);
      }
      let selectedAnswer = null;
      if (Object.prototype.hasOwnProperty.call(answers, String(position))) {
        const rawIndex = answers[String(position)];
        const validNumericValue = (typeof rawIndex === "number" && Number.isInteger(rawIndex)) ||
          (typeof rawIndex === "string" && /^\d+$/.test(rawIndex));
        if (!validNumericValue) throw new TypeError("Saved answer is not a legacy choice index at position " + position);
        selectedAnswer = questionAdapter.toCanonicalAnswer(legacyQuestion, legacyKey, Number(rawIndex));
      }
      return Object.freeze({
        position,
        questionIndex,
        canonicalQuestion,
        selectedChoiceId: selectedAnswer ? selectedAnswer.choiceId : null
      });
    });
    return Object.freeze({
      sessionId: typeof session.sessionId === "string" ? session.sessionId : null,
      subjectId: typeof session.subjectId === "string" ? session.subjectId : null,
      completed: Boolean(session.completed),
      entries: Object.freeze(entries)
    });
  }

  return Object.freeze({ createLegacyQuestionAdapter, adaptLegacySession });
});
