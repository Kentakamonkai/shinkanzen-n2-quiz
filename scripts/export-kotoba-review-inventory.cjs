"use strict";

const fs = require("node:fs");
const path = require("node:path");
const { BANKS, loadCanonicalBanks } = require("./validate-kotoba-canonical-banks.cjs");
const { LOCALES } = require("./kotoba-question-validator.cjs");
const { ALLOWED_FIELDS_BY_BANK } = require("./validate-kotoba-translation-policy.cjs");

const ROOT = path.resolve(__dirname, "..");
const OUTPUT_PATH = path.join(ROOT, "docs", "KOTOBA-01-REVIEW-INVENTORY.csv");
const BANK_CODES = Object.freeze(["n2-base", "n2-extra", "n3", "vocabulary", "kanji", "theme-betsu"]);
const COLUMNS = Object.freeze([
  "bank", "question_id", "locale", "field", "field_status",
  "translation_status", "reviewer", "reviewed_at"
]);

function csvCell(value) {
  const text = value == null ? "" : String(value);
  return /[",\r\n]/.test(text) ? '"' + text.replace(/"/g, '""') + '"' : text;
}

function buildReviewInventory(banks, locales = LOCALES) {
  if (!Array.isArray(banks) || banks.length !== BANKS.length) {
    throw new TypeError("Expected exactly six canonical banks in the documented order");
  }
  const rows = [];
  banks.forEach((records, bankIndex) => {
    if (!Array.isArray(records)) throw new TypeError(BANKS[bankIndex].file + " must be an array");
    const allowedFields = ALLOWED_FIELDS_BY_BANK[BANKS[bankIndex].file] || [];
    for (const record of records) {
      for (const locale of locales) {
        const translation = record && record.translations && record.translations[locale];
        const validTranslation = translation && typeof translation === "object" && !Array.isArray(translation);
        const provenance = validTranslation && translation.provenance || {};
        for (const field of allowedFields) {
          const value = validTranslation && typeof translation[field] === "string" && translation[field].trim();
          rows.push({
            bank: BANK_CODES[bankIndex],
            question_id: record.id,
            locale,
            field,
            field_status: value ? "present" : "missing",
            translation_status: validTranslation ? translation.status || "unknown" : "missing_translation",
            reviewer: provenance.reviewer || "",
            reviewed_at: provenance.reviewedAt || ""
          });
        }
      }
    }
  });
  return rows;
}

function summarizeReviewInventory(rows) {
  const summary = {
    rows: rows.length,
    present: 0,
    missing: 0,
    byBank: {},
    byField: {},
    byLocale: {}
  };
  for (const row of rows) {
    summary.byBank[row.bank] ||= { present: 0, missing: 0 };
    summary.byField[row.field] ||= { present: 0, missing: 0 };
    summary.byLocale[row.locale] ||= { present: 0, missing: 0 };
    const key = row.field_status === "present" ? "present" : "missing";
    summary[key]++;
    summary.byBank[row.bank][key]++;
    summary.byField[row.field][key]++;
    summary.byLocale[row.locale][key]++;
  }
  return summary;
}

function renderReviewInventoryCsv(rows) {
  return [COLUMNS.join(","), ...rows.map(row => COLUMNS.map(column => csvCell(row[column])).join(","))].join("\n") + "\n";
}

function main() {
  const rows = buildReviewInventory(loadCanonicalBanks());
  const summary = summarizeReviewInventory(rows);
  fs.writeFileSync(OUTPUT_PATH, renderReviewInventoryCsv(rows), "utf8");
  process.stdout.write(JSON.stringify({ output: path.relative(ROOT, OUTPUT_PATH), ...summary }, null, 2) + "\n");
}

if (require.main === module) main();

module.exports = { BANK_CODES, COLUMNS, buildReviewInventory, csvCell, renderReviewInventoryCsv, summarizeReviewInventory };
