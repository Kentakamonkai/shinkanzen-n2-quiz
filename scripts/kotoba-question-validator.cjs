"use strict";

const LOCALES = Object.freeze(["fr", "en", "vi", "zh-CN", "zh-TW", "ko", "es", "it", "ne", "my", "be"]);
const TRANSLATION_STATUSES = new Set(["draft", "needs_review", "verified", "rejected"]);
const QUESTION_STATUSES = new Set(["draft", "reviewed", "published", "archived"]);
const KINDS = new Set(["choice", "text", "reading", "flashcard"]);
const ID_PATTERN = /^[a-z0-9][a-z0-9._:-]*$/;

function isObject(value) {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}

function validateQuestionRecord(record) {
  const errors = [];
  const add = (path, message) => errors.push({ path, message });
  if (!isObject(record)) return [{ path: "$", message: "must be an object" }];

  if (record.schemaVersion !== 1) add("$.schemaVersion", "must equal 1");
  if (typeof record.id !== "string" || !ID_PATTERN.test(record.id)) add("$.id", "must be a stable non-empty lowercase ID");
  if (typeof record.module !== "string" || !record.module.trim()) add("$.module", "must be a non-empty string");
  if (record.term !== undefined && (typeof record.term !== "string" || !record.term.trim())) add("$.term", "must be a non-empty string when provided");
  if (record.week !== undefined && (!Number.isInteger(record.week) || record.week < 1 || record.week > 3)) add("$.week", "must be an integer from 1 to 3 when provided");
  if (record.day !== undefined && (!Number.isInteger(record.day) || record.day < 1 || record.day > 6)) add("$.day", "must be an integer from 1 to 6 when provided");
  if (record.kanji !== undefined && (typeof record.kanji !== "string" || !record.kanji.trim())) add("$.kanji", "must be a non-empty string when provided");
  if (record.word !== undefined && (typeof record.word !== "string" || !record.word.trim())) add("$.word", "must be a non-empty string when provided");
  if (record.reading !== undefined && (typeof record.reading !== "string" || !record.reading.trim())) add("$.reading", "must be a non-empty string when provided");
  if (record.step !== undefined && ![1, 2].includes(record.step)) add("$.step", "must be 1 or 2 when provided");
  if (record.number !== undefined && (!Number.isInteger(record.number) || record.number < 1 || record.number > 250)) add("$.number", "must be an integer from 1 to 250 when provided");
  if (record.themeCategory !== undefined && !["vocabulary", "grammar", "kanji"].includes(record.themeCategory)) add("$.themeCategory", "must be vocabulary, grammar, or kanji when provided");
  if (record.grammarName !== undefined && (typeof record.grammarName !== "string" || !record.grammarName.trim())) add("$.grammarName", "must be a non-empty string when provided");
  if (record.form !== undefined && (typeof record.form !== "string" || !record.form.trim())) add("$.form", "must be a non-empty string when provided");
  if (record.group !== undefined && !["A", "B"].includes(record.group)) add("$.group", "must be A or B when provided");
  if (record.module === "テーマ別") {
    if (!["vocabulary", "grammar", "kanji"].includes(record.themeCategory)) add("$.themeCategory", "theme-betsu records require a valid themeCategory");
    if (record.category !== record.themeCategory) add("$.category", "must match themeCategory for theme-betsu records");
    if (!Number.isInteger(record.chapter) || record.chapter < 1 || record.chapter > 5) add("$.chapter", "theme-betsu records require chapter 1 through 5");
    if (record.themeCategory === "vocabulary" && (typeof record.term !== "string" || !record.term.trim())) add("$.term", "theme-betsu vocabulary requires term");
    if (record.themeCategory === "grammar" && (typeof record.grammarName !== "string" || !record.grammarName.trim() || typeof record.form !== "string" || !record.form.trim())) add("$.grammarName", "theme-betsu grammar requires grammarName and form");
    if (record.themeCategory === "kanji" && (typeof record.word !== "string" || !record.word.trim() || typeof record.reading !== "string" || !record.reading.trim() || !["A", "B"].includes(record.group))) add("$.word", "theme-betsu kanji requires word, reading, and group A/B");
  }
  if (record.module === "漢字") {
    if (typeof record.kanji !== "string" || !record.kanji.trim()) add("$.kanji", "kanji records require a non-empty kanji field");
    if (typeof record.word !== "string" || !record.word.trim()) add("$.word", "kanji records require a non-empty word field");
    if (typeof record.reading !== "string" || !record.reading.trim()) add("$.reading", "kanji records require a non-empty reading field");
    if (![1, 2].includes(record.step)) add("$.step", "kanji records require step 1 or 2");
    if (!Number.isInteger(record.number) || record.number < 1 || record.number > (record.step === 1 ? 11 : 250)) add("$.number", "kanji records require a valid step number");
  }
  if (!KINDS.has(record.kind)) add("$.kind", "must be choice, text, reading, or flashcard");
  if (!isObject(record.source) || record.source.language !== "ja" || typeof record.source.prompt !== "string" || !record.source.prompt.trim()) {
    add("$.source", "must contain a non-empty Japanese prompt and language 'ja'");
  }
  if (!Array.isArray(record.choices)) {
    add("$.choices", "must be an array");
  } else {
    const seen = new Set();
    record.choices.forEach((choice, index) => {
      if (!isObject(choice) || typeof choice.id !== "string" || !choice.id.trim() || typeof choice.text !== "string" || !choice.text.trim()) {
        add("$.choices[" + index + "]", "must contain non-empty id and text strings");
        return;
      }
      if (seen.has(choice.id)) add("$.choices[" + index + "].id", "duplicate choice ID: " + choice.id);
      seen.add(choice.id);
    });
  }

  if (!isObject(record.answer)) {
    add("$.answer", "must be an object");
  } else if (record.kind === "choice") {
    if (typeof record.answer.choiceId !== "string") {
      add("$.answer.choiceId", "choice questions must reference a choice ID");
    } else if (Array.isArray(record.choices) && !record.choices.some(choice => isObject(choice) && choice.id === record.answer.choiceId)) {
      add("$.answer.choiceId", "does not reference an existing choice");
    }
    if (Array.isArray(record.choices) && record.choices.length < 2) add("$.choices", "choice questions need at least two choices");
    if (Object.prototype.hasOwnProperty.call(record.answer, "text")) add("$.answer", "choice answers must not also define text");
  } else if (KINDS.has(record.kind)) {
    if (typeof record.answer.text !== "string" || !record.answer.text.trim()) add("$.answer.text", "non-choice questions need a non-empty text answer");
    if (Object.prototype.hasOwnProperty.call(record.answer, "choiceId")) add("$.answer", "non-choice answers must not define choiceId");
  }

  if (!QUESTION_STATUSES.has(record.status)) add("$.status", "unknown question status");
  if (!isObject(record.translations)) {
    add("$.translations", "must be a locale-keyed object");
  } else {
    const translationLocales = Object.keys(record.translations);
    let verifiedCount = 0;
    translationLocales.forEach(locale => {
      const path = "$.translations." + locale;
      const translation = record.translations[locale];
      if (!LOCALES.includes(locale)) {
        add(path, "unsupported locale");
        return;
      }
      if (!isObject(translation)) {
        add(path, "must be an object");
        return;
      }
      if (!TRANSLATION_STATUSES.has(translation.status)) add(path + ".status", "unknown translation status");
      else if (translation.status === "verified") {
        verifiedCount++;
        const provenance = translation.provenance;
        if (!isObject(provenance) || !provenance.source || !provenance.reviewedAt || !provenance.reviewer) {
          add(path + ".provenance", "verified translations require source, reviewedAt, and reviewer");
        } else if (Number.isNaN(Date.parse(provenance.reviewedAt))) {
          add(path + ".provenance.reviewedAt", "must be a valid date");
        }
      }
      const hasContent = ["prompt", "definition", "explanation"].some(key => typeof translation[key] === "string" && translation[key].trim());
      if (!hasContent) add(path, "must contain prompt, definition, or explanation");
      if (translation.choices !== undefined) {
        if (!isObject(translation.choices)) add(path + ".choices", "must map stable choice IDs to strings");
        else Object.entries(translation.choices).forEach(([choiceId, text]) => {
          if (!Array.isArray(record.choices) || !record.choices.some(choice => isObject(choice) && choice.id === choiceId)) {
            add(path + ".choices." + choiceId, "references an unknown choice ID");
          }
          if (typeof text !== "string" || !text.trim()) add(path + ".choices." + choiceId, "must be a non-empty string");
        });
      }
    });
    if (record.status === "published" && verifiedCount === 0) add("$.translations", "published questions need at least one verified locale");
  }
  return errors;
}

function validateQuestionCollection(records) {
  if (!Array.isArray(records)) return [{ path: "$", message: "must be an array" }];
  const errors = [];
  const seen = new Set();
  records.forEach((record, index) => {
    validateQuestionRecord(record).forEach(error => errors.push({ ...error, path: "$[" + index + "]" + error.path.slice(1) }));
    if (isObject(record) && typeof record.id === "string") {
      if (seen.has(record.id)) errors.push({ path: "$[" + index + "].id", message: "duplicate question ID: " + record.id });
      seen.add(record.id);
    }
  });
  return errors;
}

module.exports = { LOCALES, validateQuestionRecord, validateQuestionCollection };
