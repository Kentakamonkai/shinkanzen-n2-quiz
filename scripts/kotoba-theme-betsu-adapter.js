(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  if (root) root.KOTOBA_THEME_BETSU_ADAPTER_API = api;
})(typeof window !== "undefined" ? window : globalThis, function () {
  "use strict";

  const EXPECTED_COUNT = 381;
  const EXPECTED_BY_CATEGORY = Object.freeze({ vocabulary: 179, grammar: 73, kanji: 129 });
  const SOURCE_FILES = new Set(["theme-betsu-data.js", "theme-betsu-data.js + theme-betsu.js", "theme-betsu-chapters-6-7.js", "theme-betsu-data.js + theme-betsu.js + theme-betsu-chapters-6-7.js", "theme-betsu-data.js + theme-betsu-chapters-6-7.js"]);

  function answerText(record) {
    if (record.answer && typeof record.answer.text === "string") return record.answer.text;
    if (record.answer && typeof record.answer.choiceId === "string" && Array.isArray(record.choices)) {
      const choice = record.choices.find(item => item && item.id === record.answer.choiceId);
      return choice && typeof choice.text === "string" ? choice.text : null;
    }
    return null;
  }

  function createThemeBetsuAdapter(canonicalIndex, bank) {
    if (!(canonicalIndex instanceof Map)) throw new TypeError("A canonical ID index is required");
    if (!Array.isArray(bank) || bank.length !== EXPECTED_COUNT) throw new Error("Expected exactly 381 canonical テーマ別 questions");

    const bySourceId = new Map();
    const categoryCounts = { vocabulary: 0, grammar: 0, kanji: 0 };
    for (const record of bank) {
      if (!record || record.schemaVersion !== 1 || record.module !== "テーマ別" ||
          !Object.prototype.hasOwnProperty.call(EXPECTED_BY_CATEGORY, record.category) ||
          !Number.isInteger(record.chapter) || record.chapter < 1 || record.chapter > 7 ||
          typeof record.id !== "string" || !record.provenance ||
          typeof record.provenance.sourceId !== "string" || !record.provenance.sourceId.trim() ||
          !SOURCE_FILES.has(record.provenance.sourceFile) ||
          !record.source || record.source.language !== "ja" || typeof record.source.prompt !== "string" ||
          typeof answerText(record) !== "string") {
        throw new TypeError("Invalid canonical テーマ別 question record");
      }
      if (canonicalIndex.get(record.id) !== record) {
        throw new Error("Canonical index does not reference the supplied テーマ別 record: " + record.id);
      }
      if (bySourceId.has(record.provenance.sourceId)) {
        throw new TypeError("Duplicate テーマ別 legacy source ID: " + record.provenance.sourceId);
      }
      bySourceId.set(record.provenance.sourceId, record);
      categoryCounts[record.category]++;
    }

    for (const category of Object.keys(EXPECTED_BY_CATEGORY)) {
      if (categoryCounts[category] !== EXPECTED_BY_CATEGORY[category]) {
        throw new Error("Canonical テーマ別 " + category + " bank expected " +
          EXPECTED_BY_CATEGORY[category] + " records, found " + categoryCounts[category]);
      }
    }
    if (bySourceId.size !== EXPECTED_COUNT) throw new Error("Canonical テーマ別 identity map is incomplete");

    function resolve(question, category) {
      if (!question || typeof question !== "object" || typeof question._canonicalSourceId !== "string") return null;
      const record = bySourceId.get(question._canonicalSourceId);
      if (!record) return null;
      if (record.category !== category || record.chapter !== question.chapter ||
          record.source.prompt !== question.prompt || answerText(record) !== question.answer) {
        throw new Error("Legacy テーマ別 question does not match its canonical source: " + question._canonicalSourceId);
      }

      if (category === "vocabulary") {
        if (record.kind !== "choice" || record.term !== question.term ||
            !Array.isArray(question.choices) || question.choices.length !== 4 ||
            question.choices.filter(choice => choice === answerText(record)).length !== 1) {
          throw new Error("Legacy テーマ別 vocabulary choices do not match canonical identity: " + question._canonicalSourceId);
        }
      } else if (category === "grammar") {
        if (record.kind !== "choice" || record.source.explanation !== question.example ||
            record.grammarName !== question.grammarName || record.form !== question.form ||
            !Array.isArray(question.choices) || question.choices.length !== 4 ||
            question.choices.filter(choice => choice === answerText(record)).length !== 1) {
          throw new Error("Legacy テーマ別 grammar question does not match canonical identity: " + question._canonicalSourceId);
        }
      } else if (category === "kanji") {
        if (record.kind !== "text" || record.word !== question.prompt ||
            record.reading !== question.answer || record.group !== question.group) {
          throw new Error("Legacy テーマ別 kanji question does not match canonical identity: " + question._canonicalSourceId);
        }
      } else {
        throw new TypeError("Unknown テーマ別 category: " + category);
      }
      return record;
    }

    function toDisplayQuestion(question, category) {
      const record = resolve(question, category);
      if (!record) return null;
      // Keep legacy choice order, question IDs, and saved-session shape unchanged.
      return Object.freeze({
        ...question,
        canonicalId: record.id,
        prompt: record.source.prompt,
        answer: answerText(record)
      });
    }

    return Object.freeze({ resolve, toDisplayQuestion, size: bySourceId.size, categoryCounts: Object.freeze(categoryCounts) });
  }

  return Object.freeze({ EXPECTED_COUNT, EXPECTED_BY_CATEGORY, answerText, createThemeBetsuAdapter });
});
