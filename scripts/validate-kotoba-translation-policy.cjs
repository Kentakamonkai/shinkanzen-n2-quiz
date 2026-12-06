"use strict";

const { BANKS, loadCanonicalBanks } = require("./validate-kotoba-canonical-banks.cjs");
const { LOCALES } = require("./kotoba-question-validator.cjs");

const STATUSES = Object.freeze(["draft", "needs_review", "verified", "rejected"]);
const CONTENT_FIELDS = Object.freeze(["prompt", "definition", "explanation", "example", "reading", "term"]);
const ALLOWED_FIELDS_BY_BANK = Object.freeze({
  "kotoba-n2-base.v1.json": ["prompt"],
  "kotoba-n2-extra.v1.json": ["prompt"],
  "kotoba-n3.v1.json": ["prompt", "explanation"],
  "kotoba-vocabulary.v1.json": ["definition"],
  "kotoba-kanji.v1.json": ["explanation"],
  "kotoba-theme-betsu.v1.json": ["definition"]
});
const ALLOWED_TRANSLATION_KEYS = new Set([
  ...CONTENT_FIELDS, "choices", "status", "provenance"
]);
const VERIFIED_TIMESTAMP = /^\\d{4}-\\d{2}-\\d{2}T\\d{2}:\\d{2}:\\d{2}(?:\\.\\d{1,3})?(?:Z|[+-]\\d{2}:\\d{2})$/;

function isObject(value) {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}

function validateTranslationPolicy(banks) {
  if (!Array.isArray(banks) || banks.length !== BANKS.length) {
    throw new TypeError("Expected exactly six canonical banks in the documented order");
  }

  const errors = [];
  const totals = { translations: 0, draft: 0, needs_review: 0, verified: 0, rejected: 0 };
  const add = (bank, questionId, locale, field, message) => {
    errors.push(bank + " " + questionId + " translations." + locale + (field ? "." + field : "") + ": " + message);
  };

  banks.forEach((records, bankIndex) => {
    const bank = BANKS[bankIndex];
    if (!Array.isArray(records)) {
      errors.push(bank.file + ": bank must be an array");
      return;
    }
    const allowedContent = new Set(ALLOWED_FIELDS_BY_BANK[bank.file] || []);

    records.forEach(record => {
      if (!isObject(record)) return;
      const translations = record.translations;
      if (!isObject(translations)) return;

      for (const [locale, translation] of Object.entries(translations)) {
        totals.translations++;
        if (!LOCALES.includes(locale)) {
          add(bank.file, record.id, locale, "", "unsupported locale code");
          continue;
        }
        if (!isObject(translation)) {
          add(bank.file, record.id, locale, "", "translation must be an object");
          continue;
        }

        const status = translation.status;
        if (!STATUSES.includes(status)) {
          add(bank.file, record.id, locale, "status", "must be one of " + STATUSES.join(", "));
        } else {
          totals[status]++;
        }

        for (const key of Object.keys(translation)) {
          if (!ALLOWED_TRANSLATION_KEYS.has(key)) {
            add(bank.file, record.id, locale, key, "unknown translation property");
          }
        }

        let hasContent = false;
        for (const field of CONTENT_FIELDS) {
          if (!Object.prototype.hasOwnProperty.call(translation, field)) continue;
          const value = translation[field];
          if (typeof value !== "string" || !value.trim()) {
            add(bank.file, record.id, locale, field, "must be a non-empty string when provided");
          } else {
            hasContent = true;
            if (!allowedContent.has(field)) {
              add(bank.file, record.id, locale, field, "field is not part of this bank's observed translation schema");
            }
          }
        }
        if (!hasContent) add(bank.file, record.id, locale, "", "must contain at least one non-empty content field");

        const provenance = translation.provenance;
        if (!isObject(provenance) || typeof provenance.source !== "string" || !provenance.source.trim()) {
          add(bank.file, record.id, locale, "provenance", "requires a non-empty source string");
        } else {
          if (provenance.notes !== undefined && (typeof provenance.notes !== "string" || !provenance.notes.trim())) {
            add(bank.file, record.id, locale, "provenance.notes", "must be a non-empty string when provided");
          }
          for (const key of Object.keys(provenance)) {
            if (!["source", "notes", "reviewer", "reviewedAt"].includes(key)) {
              add(bank.file, record.id, locale, "provenance." + key, "unknown provenance property");
            }
          }
        }

        if (translation.choices !== undefined) {
          if (!isObject(translation.choices)) {
            add(bank.file, record.id, locale, "choices", "must map canonical choice IDs to non-empty strings");
          } else {
            for (const [choiceId, value] of Object.entries(translation.choices)) {
              const exists = Array.isArray(record.choices) &&
                record.choices.some(choice => isObject(choice) && choice.id === choiceId);
              if (!exists) add(bank.file, record.id, locale, "choices." + choiceId, "references an unknown canonical choice ID");
              if (typeof value !== "string" || !value.trim()) {
                add(bank.file, record.id, locale, "choices." + choiceId, "must be a non-empty string");
              }
            }
          }
        }

        if (status === "verified") {
          if (!isObject(provenance)) continue;
          if (typeof provenance.reviewer !== "string" || !provenance.reviewer.trim()) {
            add(bank.file, record.id, locale, "provenance.reviewer", "verified translations require a reviewer");
          }
          if (typeof provenance.reviewedAt !== "string" ||
              !VERIFIED_TIMESTAMP.test(provenance.reviewedAt) ||
              Number.isNaN(Date.parse(provenance.reviewedAt))) {
            add(bank.file, record.id, locale, "provenance.reviewedAt", "verified translations require an ISO 8601 timestamp with timezone");
          }
        } else if (isObject(provenance) &&
            (provenance.reviewer !== undefined || provenance.reviewedAt !== undefined)) {
          add(bank.file, record.id, locale, "provenance", "reviewer and reviewedAt are reserved for verified translations");
        }
      }
    });
  });

  return { errors, totals };
}

function main() {
  const report = validateTranslationPolicy(loadCanonicalBanks());
  if (report.errors.length) {
    process.stderr.write("KOToba translation policy validation failed (" + report.errors.length + " errors):\\n");
    for (const error of report.errors) process.stderr.write("- " + error + "\\n");
    process.exitCode = 1;
    return;
  }
  process.stdout.write(
    "KOToba translation policy passed: " + report.totals.translations +
    " translation entries; " + report.totals.needs_review +
    " needs_review, " + report.totals.verified + " verified.\\n"
  );
}

if (require.main === module) main();

module.exports = {
  ALLOWED_FIELDS_BY_BANK,
  CONTENT_FIELDS,
  STATUSES,
  validateTranslationPolicy
};
