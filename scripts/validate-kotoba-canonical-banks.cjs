"use strict";

const fs = require("node:fs");
const path = require("node:path");
const { validateQuestionCollection } = require("./kotoba-question-validator.cjs");

const ROOT = path.resolve(__dirname, "..");
const BANKS = Object.freeze([
  { file: "kotoba-n2-base.v1.json", count: 200, module: "文法N2", kinds: { choice: 200 } },
  { file: "kotoba-n2-extra.v1.json", count: 240, module: "文法N2", kinds: { choice: 240 } },
  { file: "kotoba-n3.v1.json", count: 400, module: "文法N3", kinds: { choice: 400 } },
  { file: "kotoba-vocabulary.v1.json", count: 606, module: "語彙", kinds: { choice: 606 } },
  { file: "kotoba-kanji.v1.json", count: 773, module: "漢字", kinds: { flashcard: 773 } },
  { file: "kotoba-theme-betsu.v1.json", count: 381, module: "テーマ別", kinds: { choice: 252, text: 129 } }
]);

function validateCanonicalBanks(banks) {
  if (!Array.isArray(banks) || banks.length !== BANKS.length) {
    throw new TypeError("Expected exactly six canonical banks in the documented order");
  }

  const errors = [];
  const globalIds = new Map();
  let total = 0;

  banks.forEach((records, bankIndex) => {
    const expected = BANKS[bankIndex];
    const prefix = expected.file;
    if (!Array.isArray(records)) {
      errors.push(prefix + ": bank must be an array");
      return;
    }
    if (records.length !== expected.count) {
      errors.push(prefix + ": expected " + expected.count + " records, found " + records.length);
    }

    for (const error of validateQuestionCollection(records)) {
      errors.push(prefix + " " + error.path + ": " + error.message);
    }

    const sourceIds = new Set();
    const kindCounts = Object.create(null);
    for (const record of records) {
      if (!record || typeof record !== "object" || Array.isArray(record)) continue;
      total++;
      if (record.module !== expected.module) {
        errors.push(prefix + " " + String(record.id) + ": expected module " + expected.module);
      }
      kindCounts[record.kind] = (kindCounts[record.kind] || 0) + 1;

      if (typeof record.id === "string") {
        const previous = globalIds.get(record.id);
        if (previous) errors.push(prefix + ": duplicate global question ID " + record.id + " (also in " + previous + ")");
        else globalIds.set(record.id, prefix);
      }

      const provenance = record.provenance;
      if (!provenance || typeof provenance.sourceFile !== "string" || !provenance.sourceFile.trim() ||
          typeof provenance.sourceId !== "string" || !provenance.sourceId.trim()) {
        errors.push(prefix + " " + String(record.id) + ": provenance.sourceFile and provenance.sourceId are required");
      } else if (sourceIds.has(provenance.sourceId)) {
        errors.push(prefix + " " + String(record.id) + ": duplicate provenance.sourceId " + provenance.sourceId);
      } else {
        sourceIds.add(provenance.sourceId);
      }
    }

    for (const [kind, count] of Object.entries(expected.kinds)) {
      if ((kindCounts[kind] || 0) !== count) {
        errors.push(prefix + ": expected " + count + " " + kind + " records, found " + (kindCounts[kind] || 0));
      }
    }
    for (const kind of Object.keys(kindCounts)) {
      if (!Object.prototype.hasOwnProperty.call(expected.kinds, kind)) {
        errors.push(prefix + ": unexpected question kind " + kind);
      }
    }
  });

  if (total !== 2600) errors.push("Expected 2600 total canonical records, found " + total);
  if (globalIds.size !== 2600) errors.push("Expected 2600 globally unique question IDs, found " + globalIds.size);

  const n2Base = banks[0];
  if (Array.isArray(n2Base)) {
    const translationIndexes = new Set();
    for (const record of n2Base) {
      const sourceId = record && record.provenance && record.provenance.sourceId;
      const match = typeof sourceId === "string" && /^translationIndex:(\d+)$/.exec(sourceId);
      if (!match) {
        errors.push("kotoba-n2-base.v1.json " + String(record && record.id) + ": sourceId must be an explicit translationIndex:N key");
        continue;
      }
      const index = Number(match[1]);
      if (index < 0 || index > 199 || translationIndexes.has(index)) {
        errors.push("kotoba-n2-base.v1.json: invalid or duplicate translationIndex " + index);
      }
      translationIndexes.add(index);
    }
    if (translationIndexes.size !== 200) {
      errors.push("kotoba-n2-base.v1.json: expected all 200 translationIndex keys, found " + translationIndexes.size);
    }
  }

  return { errors, total, uniqueIds: globalIds.size, bankCounts: banks.map(bank => Array.isArray(bank) ? bank.length : 0) };
}

function loadCanonicalBanks(root = ROOT) {
  return BANKS.map(bank => {
    const filePath = path.join(root, "data", bank.file);
    return JSON.parse(fs.readFileSync(filePath, "utf8"));
  });
}

function main() {
  const report = validateCanonicalBanks(loadCanonicalBanks());
  if (report.errors.length) {
    process.stderr.write("KOToba canonical validation failed (" + report.errors.length + " errors):\n");
    for (const error of report.errors) process.stderr.write("- " + error + "\n");
    process.exitCode = 1;
    return;
  }
  process.stdout.write(
    "KOToba canonical validation passed: " + report.total +
    " records, " + report.uniqueIds + " globally unique IDs across six banks.\n"
  );
}

if (require.main === module) main();

module.exports = { BANKS, loadCanonicalBanks, validateCanonicalBanks };
