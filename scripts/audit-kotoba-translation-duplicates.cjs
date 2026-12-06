"use strict";

const { BANKS, loadCanonicalBanks } = require("./validate-kotoba-canonical-banks.cjs");
const { LOCALES } = require("./kotoba-question-validator.cjs");

const CONTENT_FIELDS = Object.freeze(["prompt", "definition", "explanation", "example", "reading", "term"]);

function normalizeDuplicateText(value) {
  return value.normalize("NFC").trim().replace(/\s+/g, " ");
}

function auditTranslationDuplicates(banks, locales = LOCALES) {
  if (!Array.isArray(banks) || banks.length !== BANKS.length) {
    throw new TypeError("Expected exactly six canonical banks in the documented order");
  }

  const report = {
    totalQuestions: 0,
    duplicateGroups: 0,
    duplicateRecords: 0,
    sameSourcePromptGroups: 0,
    differentSourcePromptGroups: 0,
    banks: []
  };

  banks.forEach((records, bankIndex) => {
    const bank = BANKS[bankIndex];
    if (!Array.isArray(records)) throw new TypeError(bank.file + " must be an array");
    report.totalQuestions += records.length;
    const bankReport = {
      file: bank.file,
      questions: records.length,
      duplicateGroups: 0,
      duplicateRecords: 0,
      sameSourcePromptGroups: 0,
      differentSourcePromptGroups: 0,
      locales: {}
    };

    for (const locale of locales) {
      const localeReport = {
        duplicateGroups: 0,
        duplicateRecords: 0,
        sameSourcePromptGroups: 0,
        differentSourcePromptGroups: 0,
        fields: {}
      };

      for (const field of CONTENT_FIELDS) {
        const groups = new Map();
        for (const record of records) {
          const value = record && record.translations && record.translations[locale] &&
            record.translations[locale][field];
          if (typeof value !== "string" || !value.trim()) continue;
          const key = normalizeDuplicateText(value);
          if (!groups.has(key)) groups.set(key, []);
          groups.get(key).push(record);
        }

        const duplicates = [...groups.entries()].filter(([, group]) => group.length > 1);
        const fieldReport = {
          duplicateGroups: duplicates.length,
          duplicateRecords: duplicates.reduce((sum, [, group]) => sum + group.length, 0),
          sameSourcePromptGroups: 0,
          differentSourcePromptGroups: 0,
          examples: []
        };

        for (const [text, group] of duplicates) {
          const sourcePrompts = [...new Set(group
            .map(record => record && record.source && record.source.prompt)
            .filter(prompt => typeof prompt === "string" && prompt.trim()))];
          if (sourcePrompts.length === 1) fieldReport.sameSourcePromptGroups++;
          else fieldReport.differentSourcePromptGroups++;

          if (fieldReport.examples.length < 3) {
            fieldReport.examples.push({
              questionIds: group.slice(0, 6).map(record => record.id),
              sourcePromptCount: sourcePrompts.length,
              sourcePrompts: sourcePrompts.slice(0, 3),
              normalizedTextSample: text.slice(0, 120)
            });
          }
        }

        localeReport.fields[field] = fieldReport;
        localeReport.duplicateGroups += fieldReport.duplicateGroups;
        localeReport.duplicateRecords += fieldReport.duplicateRecords;
        localeReport.sameSourcePromptGroups += fieldReport.sameSourcePromptGroups;
        localeReport.differentSourcePromptGroups += fieldReport.differentSourcePromptGroups;
      }

      bankReport.locales[locale] = localeReport;
      bankReport.duplicateGroups += localeReport.duplicateGroups;
      bankReport.duplicateRecords += localeReport.duplicateRecords;
      bankReport.sameSourcePromptGroups += localeReport.sameSourcePromptGroups;
      bankReport.differentSourcePromptGroups += localeReport.differentSourcePromptGroups;
    }

    report.duplicateGroups += bankReport.duplicateGroups;
    report.duplicateRecords += bankReport.duplicateRecords;
    report.sameSourcePromptGroups += bankReport.sameSourcePromptGroups;
    report.differentSourcePromptGroups += bankReport.differentSourcePromptGroups;
    report.banks.push(bankReport);
  });

  return report;
}

function main() {
  const report = auditTranslationDuplicates(loadCanonicalBanks());
  process.stdout.write(JSON.stringify(report, null, 2) + "\n");
}

if (require.main === module) main();

module.exports = { CONTENT_FIELDS, auditTranslationDuplicates, normalizeDuplicateText };
