(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  if (root) root.KOTOBA_CANONICAL_RUNTIME = api;
})(typeof window !== "undefined" ? window : globalThis, function () {
  "use strict";

  const BANK_PATHS = Object.freeze([
    "./data/kotoba-n2-base.v1.json",
    "./data/kotoba-n2-extra.v1.json",
    "./data/kotoba-n3.v1.json",
    "./data/kotoba-vocabulary.v1.json",
    "./data/kotoba-kanji.v1.json",
    "./data/kotoba-theme-betsu.v1.json"
  ]);

  function isCanonicalQuestion(value) {
    return Boolean(value && typeof value === "object" && !Array.isArray(value) &&
      value.schemaVersion === 1 && typeof value.id === "string" && value.id.trim() &&
      value.source && value.source.language === "ja" && typeof value.source.prompt === "string");
  }

  function indexCanonicalBanks(banks) {
    if (!Array.isArray(banks)) throw new TypeError("Canonical banks must be an array");
    const index = new Map();
    for (const bank of banks) {
      if (!Array.isArray(bank)) throw new TypeError("Each canonical bank must be an array");
      for (const question of bank) {
        if (!isCanonicalQuestion(question)) throw new TypeError("Invalid canonical question record");
        if (index.has(question.id)) throw new TypeError("Duplicate canonical question ID: " + question.id);
        index.set(question.id, question);
      }
    }
    return index;
  }

  function resolveQuestionById(index, id) {
    if (!(index instanceof Map) || typeof id !== "string" || !id.trim()) return null;
    return index.get(id) || null;
  }

  function verifiedLocaleEntry(question, locale) {
    if (!isCanonicalQuestion(question) || typeof locale !== "string") return null;
    const entry = question.translations && question.translations[locale];
    return entry && entry.status === "verified" ? entry : null;
  }

  function resolveLocalizedField(question, locale, field, unavailable) {
    if (!isCanonicalQuestion(question)) return null;
    if (!["prompt", "definition", "explanation"].includes(field)) {
      throw new TypeError("Unsupported canonical localized field: " + field);
    }
    const entry = verifiedLocaleEntry(question, locale);
    const value = entry && entry[field];
    return typeof value === "string" && value.trim() ? value : unavailable;
  }

  function resolveQuestionDisplay(index, id, locale, unavailable) {
    const question = resolveQuestionById(index, id);
    if (!question) return null;
    const field = question.kind === "flashcard" ? "definition" : "prompt";
    const choices = Array.isArray(question.choices)
      ? question.choices.map(choice => ({ id: choice.id, text: choice.text }))
      : [];
    return {
      id: question.id,
      module: question.module || null,
      kind: question.kind,
      sourcePrompt: question.source.prompt,
      localizedPrompt: resolveLocalizedField(question, locale, field, unavailable),
      choices,
      correctChoiceId: question.answer && typeof question.answer.choiceId === "string"
        ? question.answer.choiceId
        : null,
      explanation: resolveLocalizedField(question, locale, "explanation", unavailable)
    };
  }

  async function loadCanonicalBanks(fetchImpl, paths) {
    const fetcher = fetchImpl || (typeof fetch === "function" ? fetch.bind(globalThis) : null);
    if (typeof fetcher !== "function") throw new TypeError("A fetch implementation is required");
    const targets = Array.isArray(paths) ? paths : BANK_PATHS;
    const banks = await Promise.all(targets.map(async path => {
      const response = await fetcher(path);
      if (!response || response.ok !== true) throw new Error("Failed to load canonical bank: " + path);
      const data = await response.json();
      if (!Array.isArray(data)) throw new TypeError("Canonical bank file must contain an array: " + path);
      return data;
    }));
    return { banks, index: indexCanonicalBanks(banks) };
  }

  return Object.freeze({
    BANK_PATHS,
    isCanonicalQuestion,
    indexCanonicalBanks,
    resolveQuestionById,
    resolveLocalizedField,
    resolveQuestionDisplay,
    loadCanonicalBanks
  });
});
