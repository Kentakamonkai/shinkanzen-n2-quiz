"use strict";

const { BANKS, loadCanonicalBanks } = require("./validate-kotoba-canonical-banks.cjs");

const SOURCE_POLICY = Object.freeze([
  {
    file: "kotoba-n2-base.v1.json",
    sourceFiles: ["data.js"],
    sourceId: /^translationIndex:(?:0|[1-9]\d?|1\d\d)$/
  },
  {
    file: "kotoba-n2-extra.v1.json",
    sourceFiles: ["n2-extra-questions.js"],
    sourceId: /^n2-extra-\d{2}-\d{3}$/
  },
  {
    file: "kotoba-n3.v1.json",
    sourceFiles: ["n3-data.js", "n3-manual-data.js"],
    sourceId: /^n3-(?:\d+|J)-new-\d{2}$|^n3-manual-\d{1,3}$/
  },
  {
    file: "kotoba-vocabulary.v1.json",
    sourceFiles: [
      "vocabulary.js", "vocabulary-day2.js", "vocabulary-day3.js",
      "vocabulary-day4.js", "vocabulary-day5.js", "vocabulary-day6.js",
      "vocabulary-week2-day1.js", "vocabulary-week2-day2.js", "vocabulary-week2-day3.js",
      "vocabulary-week2-day4.js", "vocabulary-week2-day5.js", "vocabulary-week2-day6.js",
      "vocabulary-week3-day1.js", "vocabulary-week3-day2.js", "vocabulary-week3-day3.js",
      "vocabulary-week3-day4.js", "vocabulary-week3-day5.js", "vocabulary-week3-day6.js"
    ],
    sourceId: /^w[1-3]d[1-6]_\d{3}$/
  },
  {
    file: "kotoba-kanji.v1.json",
    sourceFiles: [
      "kanji-study-data.js", "kanji-study-data-1-90.js",
      "kanji-study-data-91-190.js", "kanji-study-data-191-250.js"
    ],
    sourceId: /^legacy-[a-f0-9]{16}$/
  },
  {
    file: "kotoba-theme-betsu.v1.json",
    sourceFiles: ["theme-betsu-data.js + theme-betsu.js", "theme-betsu-data.js", "theme-betsu-data.js + theme-betsu.js + theme-betsu-chapters-6-7.js", "theme-betsu-data.js + theme-betsu-chapters-6-7.js"],
    sourceId: /^(?:vocabulary|kanji)-[1-7]-\d+$|^grammar-[1-7]-\d+-example-\d+$/
  }
]);

function validateImportProvenance(banks) {
  if (!Array.isArray(banks) || banks.length !== BANKS.length) {
    throw new TypeError("Expected exactly six canonical banks in the documented order");
  }

  const errors = [];
  const totals = { records: 0, sourceFiles: 0, sourceIds: 0 };
  const add = (file, id, field, message) => errors.push(file + " " + id + " provenance." + field + ": " + message);

  banks.forEach((records, index) => {
    const policy = SOURCE_POLICY[index];
    if (!Array.isArray(records)) {
      errors.push(policy.file + ": bank must be an array");
      return;
    }

    const seenSourceIds = new Set();
    for (const record of records) {
      if (!record || typeof record !== "object" || Array.isArray(record)) continue;
      totals.records++;
      const provenance = record.provenance;
      if (!provenance || typeof provenance !== "object" || Array.isArray(provenance)) {
        add(policy.file, record.id, "", "must be an object");
        continue;
      }

      const sourceFile = provenance.sourceFile;
      if (typeof sourceFile !== "string" || !policy.sourceFiles.includes(sourceFile)) {
        add(policy.file, record.id, "sourceFile", "must match a known source file for this bank");
      } else {
        totals.sourceFiles++;
      }

      const sourceId = provenance.sourceId;
      if (typeof sourceId !== "string" || !policy.sourceId.test(sourceId)) {
        add(policy.file, record.id, "sourceId", "does not match the bank's explicit source identity format");
      } else {
        totals.sourceIds++;
      }

      if (typeof sourceId === "string" && sourceId.trim()) {
        if (seenSourceIds.has(sourceId)) add(policy.file, record.id, "sourceId", "duplicate source identity " + sourceId);
        seenSourceIds.add(sourceId);
      }
    }
  });

  return { errors, totals };
}

function main() {
  const report = validateImportProvenance(loadCanonicalBanks());
  if (report.errors.length) {
    process.stderr.write("KOToba import provenance validation failed (" + report.errors.length + " errors):\n");
    for (const error of report.errors) process.stderr.write("- " + error + "\n");
    process.exitCode = 1;
    return;
  }
  process.stdout.write(
    "KOToba import provenance passed: " + report.totals.records +
    " records with " + report.totals.sourceFiles + " recognized source files and " +
    report.totals.sourceIds + " explicit source identities.\n"
  );
}

if (require.main === module) main();

module.exports = { SOURCE_POLICY, validateImportProvenance };
