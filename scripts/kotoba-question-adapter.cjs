"use strict";

const { LOCALES } = require("./kotoba-question-validator.cjs");

function isObject(value) {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}

function ensureLocale(target, locale, options, fieldName) {
  if (!LOCALES.includes(locale)) throw new TypeError("Unsupported translation locale: " + locale);
  if (!target[locale]) {
    target[locale] = {
      status: "needs_review",
      provenance: {
        source: options.sourceFile || "legacy import",
        notes: "Imported from " + fieldName + " without linguistic verification; review against the Japanese source before publication."
      }
    };
  }
  return target[locale];
}

function importLocaleMap(target, source, options, fieldName) {
  if (source !== undefined && !isObject(source)) {
    throw new TypeError("Legacy " + fieldName + " must be a locale-keyed object");
  }
  for (const [locale, value] of Object.entries(source || {})) {
    if (Object.prototype.hasOwnProperty.call(target, locale)) {
      throw new TypeError("Duplicate prompt translation locale across legacy fields: " + locale);
    }
    if (typeof value !== "string" || !value.trim()) continue;
    ensureLocale(target, locale, options, fieldName).prompt = value;
  }
}

function importExplanationMap(target, source, options, fieldName) {
  if (source !== undefined && !isObject(source)) {
    throw new TypeError("Legacy " + fieldName + " must be a locale-keyed object");
  }
  for (const [locale, value] of Object.entries(source || {})) {
    if (typeof value !== "string" || !value.trim()) continue;
    const entry = ensureLocale(target, locale, options, fieldName);
    if (entry.explanation && entry.explanation !== value) {
      throw new TypeError("Conflicting explanation translation for locale: " + locale);
    }
    entry.explanation = value;
  }
}

function adaptLegacyQuestion(question, options = {}) {
  if (!isObject(question)) throw new TypeError("Legacy question must be an object");
  const sourceId = typeof question.id === "string" ? question.id.trim() : "";
  if (!sourceId) throw new TypeError("Legacy question must have a stable ID");
  const id = sourceId.toLowerCase();
  if (typeof question.prompt !== "string" || !question.prompt.trim()) throw new TypeError("Legacy question must have a Japanese prompt");
  if (!Array.isArray(question.choices) || question.choices.length < 2) throw new TypeError("Legacy choice question must have at least two choices");
  const answerIndex = question.answer;
  if (!Number.isInteger(answerIndex) || answerIndex < 0 || answerIndex >= question.choices.length) {
    throw new RangeError("Legacy answer index does not reference a choice");
  }

  const choices = question.choices.map((text, index) => {
    if (typeof text !== "string" || !text.trim()) throw new TypeError("Legacy choices must be non-empty strings");
    return { id: id + ":choice:" + String(index + 1).padStart(2, "0"), text };
  });
  const translations = {};
  importLocaleMap(translations, question.translations, options, "translations");
  importLocaleMap(translations, question.promptTranslations, options, "promptTranslations");

  importExplanationMap(translations, question.ruleTranslations, options, "ruleTranslations");
  if (typeof question.explanation === "string" && question.explanation.trim() && !translations.fr?.explanation) {
    importExplanationMap(translations, { fr: question.explanation }, options, "explanation");
  }
  importExplanationMap(translations, question.explanations, options, "explanations");

  const record = {
    schemaVersion: 1,
    id,
    module: options.module || "文法N2",
    kind: "choice",
    source: { language: "ja", prompt: question.prompt },
    choices,
    answer: { choiceId: choices[answerIndex].id },
    status: "draft",
    provenance: {
      sourceFile: options.sourceFile || "legacy data",
      sourceId,
      notes: "Adapted from a legacy runtime question; imported translations and explanations remain unverified."
    },
    translations
  };
  if (question.grammar) record.category = String(question.grammar);
  if (Number.isInteger(question.ch) && question.ch > 0) record.chapter = question.ch;
  if (question.block !== undefined) {
    record.chapter = String(question.block);
    record.category = record.category || "block-" + String(question.block);
  }
  return record;
}

function adaptLegacyCollection(questions, options = {}) {
  if (!Array.isArray(questions)) throw new TypeError("Legacy question collection must be an array");
  const seen = new Set();
  return questions.map(question => {
    const record = adaptLegacyQuestion(question, options);
    if (seen.has(record.id)) throw new TypeError("Duplicate legacy question ID: " + record.id);
    seen.add(record.id);
    return record;
  });
}

module.exports = { adaptLegacyQuestion, adaptLegacyCollection };
