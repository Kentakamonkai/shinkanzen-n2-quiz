"use strict";

const fs = require("node:fs");
const path = require("node:path");
const { LOCALES } = require("./kotoba-question-validator.cjs");

const ROOT = path.resolve(__dirname, "..");
const DATA_PATH = path.join(ROOT, "data", "kotoba-theme-betsu.v1.json");
const CONTENT_CATEGORIES = new Set(["vocabulary", "grammar"]);

function isNonEmptyString(value) {
  return typeof value === "string" && value.trim().length > 0;
}

function auditThemeBetsuLocalization(records, locales = LOCALES) {
  if (!Array.isArray(records)) throw new TypeError("Canonical theme-betsu records must be an array");
  if (!Array.isArray(locales) || locales.length !== 11 || new Set(locales).size !== 11) {
    throw new TypeError("Expected the eleven supported locales");
  }

  const applicable = records.filter(record => CONTENT_CATEGORIES.has(record?.themeCategory));
  const report = {
    totalRecords: records.length,
    applicableQuestions: applicable.length,
    localeCount: locales.length,
    locales: {},
    provenance: { japaneseSource: 0, frenchChained: 0, unknown: 0 },
    identicalFrenchMatches: [],
    scriptLeakCandidates: [],
    errors: []
  };

  for (const locale of locales) {
    const summary = {
      present: 0,
      missing: 0,
      needs_review: 0,
      verified: 0,
      draft: 0,
      rejected: 0,
      japaneseSource: 0,
      frenchChained: 0,
      unknownSource: 0
    };

    for (const record of applicable) {
      const translation = record.translations?.[locale];
      if (!translation || !isNonEmptyString(translation.definition)) {
        summary.missing++;
        report.errors.push(record.id + " " + locale + ": missing non-empty definition");
        continue;
      }
      summary.present++;
      if (Object.prototype.hasOwnProperty.call(summary, translation.status)) summary[translation.status]++;
      const source = translation.provenance?.source || "";
      if (source.startsWith("ja.")) {
        summary.japaneseSource++;
        report.provenance.japaneseSource++;
      } else if (source === "fr.definition") {
        summary.frenchChained++;
        report.provenance.frenchChained++;
      } else {
        summary.unknownSource++;
        report.provenance.unknown++;
      }

      if (locale !== "fr" && translation.definition === record.translations?.fr?.definition) {
        report.identicalFrenchMatches.push({
          id: record.id,
          locale,
          definition: translation.definition,
          note: "Potential cognate or untranslated value; requires human review, not an automatic failure."
        });
      }

      if (!["zh-CN", "zh-TW"].includes(locale) &&
          /[\u3040-\u30ff]/u.test(translation.definition)) {
        report.scriptLeakCandidates.push({
          id: record.id,
          locale,
          definition: translation.definition
        });
      }
    }

    report.locales[locale] = summary;
  }

  report.legacyFrenchChainedQuestions = applicable.filter(record =>
    locales.some(locale => locale !== "fr" &&
      record.translations?.[locale]?.provenance?.source === "fr.definition")
  ).length;
  report.japaneseSourcedQuestions = applicable.filter(record =>
    locales.filter(locale => locale !== "fr").every(locale =>
      record.translations?.[locale]?.provenance?.source?.startsWith("ja.")
    )
  ).length;

  return report;
}

function main() {
  const records = JSON.parse(fs.readFileSync(DATA_PATH, "utf8"));
  const report = auditThemeBetsuLocalization(records);
  process.stdout.write(JSON.stringify(report, null, 2) + "\n");
  if (report.errors.length || report.scriptLeakCandidates.length) process.exitCode = 1;
}

if (require.main === module) main();

module.exports = { auditThemeBetsuLocalization };
