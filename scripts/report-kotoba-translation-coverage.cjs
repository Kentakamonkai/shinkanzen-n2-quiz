"use strict";

const path = require("node:path");
const { BANKS, loadCanonicalBanks } = require("./validate-kotoba-canonical-banks.cjs");
const { LOCALES } = require("./kotoba-question-validator.cjs");

const CONTENT_FIELDS = Object.freeze(["prompt", "definition", "explanation", "example", "reading", "term"]);

function normalizeForDuplicateScan(value) {
  return value.normalize("NFC").trim().replace(/\\s+/g, " ");
}

function summarizeTranslationCoverage(banks, locales = LOCALES) {
  if (!Array.isArray(banks) || banks.length !== BANKS.length) {
    throw new TypeError("Expected exactly six canonical banks in the documented order");
  }

  const report = {
    totalQuestions: 0,
    totalLocaleSlots: 0,
    totalPresent: 0,
    totalMissing: 0,
    totalVerified: 0,
    totalNeedsReview: 0,
    totalDraft: 0,
    totalRejected: 0,
    banks: [],
    locales: {}
  };

  for (const locale of locales) {
    report.locales[locale] = {
      questions: 0, present: 0, missing: 0,
      verified: 0, needs_review: 0, draft: 0, rejected: 0
    };
  }

  banks.forEach((records, bankIndex) => {
    const bank = BANKS[bankIndex];
    if (!Array.isArray(records)) throw new TypeError(bank.file + " must be an array");
    const bankReport = { file: bank.file, questions: records.length, locales: {} };
    report.totalQuestions += records.length;

    for (const locale of locales) {
      const summary = {
        questions: records.length, present: 0, missing: 0,
        verified: 0, needs_review: 0, draft: 0, rejected: 0,
        contentFields: Object.fromEntries(CONTENT_FIELDS.map(field => [field, 0])),
        duplicateText: Object.fromEntries(CONTENT_FIELDS.map(field => [field, { groups: 0, records: 0, sampleQuestionIds: [] }]))
      };
      const seenByField = Object.fromEntries(CONTENT_FIELDS.map(field => [field, new Map()]));

      for (const record of records) {
        const translation = record && record.translations && record.translations[locale];
        if (!translation || typeof translation !== "object" || Array.isArray(translation)) {
          summary.missing++;
          continue;
        }

        summary.present++;
        if (Object.prototype.hasOwnProperty.call(summary, translation.status)) {
          summary[translation.status]++;
        }

        for (const field of CONTENT_FIELDS) {
          const value = translation[field];
          if (typeof value !== "string" || !value.trim()) continue;
          summary.contentFields[field]++;
          const key = normalizeForDuplicateScan(value);
          const groups = seenByField[field];
          if (!groups.has(key)) groups.set(key, []);
          groups.get(key).push(record.id);
        }
      }

      for (const field of CONTENT_FIELDS) {
        const duplicates = [...seenByField[field].values()].filter(ids => ids.length > 1);
        summary.duplicateText[field] = {
          groups: duplicates.length,
          records: duplicates.reduce((sum, ids) => sum + ids.length, 0),
          sampleQuestionIds: duplicates.slice(0, 3).flatMap(ids => ids.slice(0, 2))
        };
      }

      bankReport.locales[locale] = summary;
      const localeTotal = report.locales[locale];
      for (const key of ["questions", "present", "missing", "verified", "needs_review", "draft", "rejected"]) {
        localeTotal[key] += summary[key];
      }
      report.totalLocaleSlots += summary.questions;
      report.totalPresent += summary.present;
      report.totalMissing += summary.missing;
      report.totalVerified += summary.verified;
      report.totalNeedsReview += summary.needs_review;
      report.totalDraft += summary.draft;
      report.totalRejected += summary.rejected;
    }

    report.banks.push(bankReport);
  });

  return report;
}

function main() {
  const report = summarizeTranslationCoverage(loadCanonicalBanks());
  process.stdout.write(JSON.stringify(report, null, 2) + "\\n");
}

if (require.main === module) main();

module.exports = { CONTENT_FIELDS, summarizeTranslationCoverage };
