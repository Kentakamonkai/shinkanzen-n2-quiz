(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  if (root) root.KOTOBA_RANDOM_ALL_ADAPTER_API = api;
})(typeof window !== "undefined" ? window : globalThis, function () {
  "use strict";

  const BANK_COUNTS = Object.freeze({ "文法N3": 400, "語彙": 606, "漢字": 773, "テーマ別": 240 });

  function answerText(record) {
    if (record && record.answer && typeof record.answer.text === "string") return record.answer.text;
    if (record && record.answer && typeof record.answer.choiceId === "string" && Array.isArray(record.choices)) {
      const choice = record.choices.find(item => item && item.id === record.answer.choiceId);
      return choice && typeof choice.text === "string" ? choice.text : null;
    }
    return null;
  }

  function createRandomAllAdapter(canonicalIndex, banks) {
    if (!(canonicalIndex instanceof Map)) throw new TypeError("A canonical ID index is required");
    if (!Array.isArray(banks) || banks.length !== 6) throw new TypeError("All six canonical banks are required");
    const expected = [400, 606, 773, 240];
    const selected = [banks[2], banks[3], banks[4], banks[5]];
    selected.forEach((bank, index) => {
      if (!Array.isArray(bank) || bank.length !== expected[index]) {
        throw new Error("Random All canonical source bank has an unexpected size");
      }
    });

    const bySourceId = new Map();
    for (const record of selected.flat()) {
      if (!record || record.schemaVersion !== 1 || typeof record.id !== "string" ||
          !record.provenance || typeof record.provenance.sourceId !== "string" ||
          !record.provenance.sourceId.trim() || !record.source || record.source.language !== "ja" ||
          typeof record.source.prompt !== "string") {
        throw new TypeError("Invalid canonical Random All source record");
      }
      if (canonicalIndex.get(record.id) !== record) {
        throw new Error("Canonical index does not reference the supplied Random All record: " + record.id);
      }
      if (bySourceId.has(record.provenance.sourceId)) {
        throw new TypeError("Duplicate Random All legacy source ID: " + record.provenance.sourceId);
      }
      bySourceId.set(record.provenance.sourceId, record);
    }

    function resolve(question) {
      if (!question || typeof question !== "object" || typeof question._canonicalSourceId !== "string") return null;
      const record = bySourceId.get(question._canonicalSourceId);
      if (!record) throw new Error("Unknown Random All canonical source ID: " + question._canonicalSourceId);
      const source = String(question._sourceSubject || "");
      if (source === "n3" || source === "vocabulary") {
        const moduleName = source === "n3" ? "文法N3" : "語彙";
        if (record.module !== moduleName || record.kind !== "choice" ||
            question.prompt !== record.source.prompt || !Array.isArray(question.choices) ||
            !Number.isInteger(question.answer) || question.answer < 0 || question.answer >= question.choices.length) {
          throw new Error("Random All direct question does not match its canonical source: " + question._canonicalSourceId);
        }
        const correct = answerText(record);
        const canonicalChoices = record.choices.map(choice => choice && choice.text);
        if (typeof correct !== "string" || question.choices.length !== canonicalChoices.length ||
            canonicalChoices.some(text => typeof text !== "string" || question.choices.filter(value => value === text).length !== 1) ||
            question.choices[question.answer] !== correct) {
          throw new Error("Random All choices or answer differ from canonical source: " + question._canonicalSourceId);
        }
        return record;
      }
      if (source === "kanji") {
        if (record.module !== "漢字" || record.kind !== "flashcard" ||
            question.word !== record.word || question.reading !== record.reading ||
            question.example !== record.source.explanation) {
          throw new Error("Random All kanji row does not match its canonical source: " + question._canonicalSourceId);
        }
        return record;
      }
      if (source === "theme-betsu-vocab") {
        if (record.module !== "テーマ別" || record.category !== "vocabulary" ||
            question.term !== record.term || question.answer !== record.reading ||
            question._randomChapter !== record.chapter) {
          throw new Error("Random All theme vocabulary does not match its canonical source: " + question._canonicalSourceId);
        }
        return record;
      }
      if (source === "theme-betsu-grammar") {
        if (record.module !== "テーマ別" || record.category !== "grammar" ||
            question.example !== record.source.explanation || question.grammarName !== record.grammarName ||
            question.form !== record.form || question._randomChapter !== record.chapter ||
            question.answer !== answerText(record)) {
          throw new Error("Random All theme grammar does not match its canonical source: " + question._canonicalSourceId);
        }
        return record;
      }
      if (source === "theme-betsu-kanji") {
        if (record.module !== "テーマ別" || record.category !== "kanji" ||
            question.word !== record.word || question.answer !== record.reading ||
            question.group !== record.group || question._randomChapter !== record.chapter) {
          throw new Error("Random All theme kanji does not match its canonical source: " + question._canonicalSourceId);
        }
        return record;
      }
      return null;
    }

    function toDisplayQuestion(question) {
      const record = resolve(question);
      if (!record) return null;
      const view = { ...question, canonicalId: record.id, _canonicalQuestionId: record.id };
      if (question._sourceSubject === "n3" || question._sourceSubject === "vocabulary") {
        const byText = new Map(record.choices.map(choice => [choice.text, choice]));
        const choices = question.choices.map(text => byText.get(text).text);
        const answer = choices.indexOf(answerText(record));
        if (answer < 0) throw new Error("Canonical answer is missing from Random All choices: " + record.id);
        view.prompt = record.source.prompt;
        view.choices = choices;
        view.answer = answer;
      }
      return Object.freeze(view);
    }

    return Object.freeze({ resolve, toDisplayQuestion, size: bySourceId.size });
  }

  return Object.freeze({ BANK_COUNTS, answerText, createRandomAllAdapter });
});
