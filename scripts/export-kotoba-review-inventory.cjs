"use strict";

const fs = require("node:fs");
const path = require("node:path");
const { BANKS, loadCanonicalBanks } = require("./validate-kotoba-canonical-banks.cjs");
const { LOCALES } = require("./kotoba-question-validator.cjs");
const { ALLOWED_FIELDS_BY_BANK, CONTENT_FIELDS } = require("./validate-kotoba-translation-policy.cjs");

const ROOT = path.resolve(__dirname, "..");
const OUTPUT_PATH = path.join(ROOT, "docs", "KOTOBA-01-REVIEW-INVENTORY.csv");
const COLUMNS = Object.freeze([
  "bank_file", "question_id", "module", "category", "kind", "locale",
  "translation_status", "translation_source", "reviewer", "reviewed_at",
  "source_prompt", "source_explanation", "source_lexeme", "source_reading", "source_form",
  ...CONTENT_FIELDS.flatMap(field => [field + "_status", field + "_value"])
]);

function csvCell(value) {
  const text = value == null ? "" : String(value);
  return /[",\\r\\n]/.test(text) ? '"' + text.replace(/"/g, '""') + '"' : text;
}

function buildReviewInventory(banks, locales = LOCALES) {
  if (!Array.isArray(banks) || banks.length !== BANKS.length) {
    throw new TypeError("Expected exactly six canonical banks in the documented order");
  }
  const rows = [];
  banks.forEach((records, bankIndex) => {
    if (!Array.isArray(records)) throw new TypeError(BANKS[bankIndex].file + " must be an array");
    const allowedFields = new Set(ALLOWED_FIELDS_BY_BANK[BANKS[bankIndex].file] || []);
    for (const record of records) {
      for (const locale of locales) {
        const translation = record && record.translations && record.translations[locale];
        const validTranslation = translation && typeof translation === "object" && !Array.isArray(translation);
        const provenance = validTranslation && translation.provenance || {};
        const row = {
          bank_file: BANKS[bankIndex].file,
          question_id: record.id,
          module: record.module || "",
          category: record.category || record.themeCategory || "",
          kind: record.kind || "",
          locale,
          translation_status: validTranslation ? translation.status || "unknown" : "missing_translation",
          translation_source: provenance.source || "",
          reviewer: provenance.reviewer || "",
          reviewed_at: provenance.reviewedAt || "",
          source_prompt: record.source && record.source.prompt || "",
          source_explanation: record.explanationSource || record.source && record.source.explanation || "",
          source_lexeme: record.term || record.word || record.grammarName || "",
          source_reading: record.reading || "",
          source_form: record.form || ""
        };
        for (const field of CONTENT_FIELDS) {
          if (!allowedFields.has(field)) {
            row[field + "_status"] = "not_applicable";
            row[field + "_value"] = "";
            continue;
          }
          const value = validTranslation && typeof translation[field] === "string" && translation[field].trim()
            ? translation[field] : "";
          row[field + "_status"] = value ? "present" : "missing";
          row[field + "_value"] = value;
        }
        rows.push(row);
      }
    }
  });
  return rows;
}

function summarizeReviewInventory(rows) {
  const summary = {
    questionLocaleRows: rows.length,
    reviewUnits: 0,
    present: 0,
    missing: 0,
    byBank: {},
    byField: {},
    byLocale: {}
  };
  for (const row of rows) {
    summary.byBank[row.bank_file] ||= { rows: 0, reviewUnits: 0, present: 0, missing: 0, fields: {} };
    summary.byBank[row.bank_file].rows++;
    summary.byLocale[row.locale] ||= { reviewUnits: 0, present: 0, missing: 0 };
    for (const field of CONTENT_FIELDS) {
      const status = row[field + "_status"];
      if (status === "not_applicable") continue;
      summary.reviewUnits++;
      summary.byBank[row.bank_file].reviewUnits++;
      summary.byLocale[row.locale].reviewUnits++;
      summary.byField[field] ||= { present: 0, missing: 0 };
      summary.byBank[row.bank_file].fields[field] ||= { present: 0, missing: 0 };
      if (status === "present") {
        summary.present++;
        summary.byBank[row.bank_file].present++;
        summary.byLocale[row.locale].present++;
        summary.byField[field].present++;
        summary.byBank[row.bank_file].fields[field].present++;
      } else {
        summary.missing++;
        summary.byBank[row.bank_file].missing++;
        summary.byLocale[row.locale].missing++;
        summary.byField[field].missing++;
        summary.byBank[row.bank_file].fields[field].missing++;
      }
    }
  }
  return summary;
}

function renderReviewInventoryCsv(rows) {
  return [COLUMNS.join(","), ...rows.map(row => COLUMNS.map(column => csvCell(row[column])).join(","))].join("\\n") + "\\n";
}

function main() {
  const rows = buildReviewInventory(loadCanonicalBanks());
  const summary = summarizeReviewInventory(rows);
  fs.writeFileSync(OUTPUT_PATH, renderReviewInventoryCsv(rows), "utf8");
  process.stdout.write(JSON.stringify({ output: path.relative(ROOT, OUTPUT_PATH), ...summary }, null, 2) + "\\n");
}

if (require.main === module) main();

module.exports = { COLUMNS, buildReviewInventory, csvCell, renderReviewInventoryCsv, summarizeReviewInventory };
