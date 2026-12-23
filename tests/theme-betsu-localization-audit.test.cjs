"use strict";

const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { test } = require("node:test");
const { auditThemeBetsuLocalization } = require("../scripts/audit-theme-betsu-localization.cjs");
const { LOCALES } = require("../scripts/kotoba-question-validator.cjs");

const records = JSON.parse(fs.readFileSync(
  path.join(__dirname, "..", "data", "kotoba-theme-betsu.v1.json"), "utf8"
));

test("theme-betsu localization audit accounts for all 252 applicable questions in eleven locales", () => {
  const report = auditThemeBetsuLocalization(records);
  assert.equal(report.totalRecords, 381);
  assert.equal(report.applicableQuestions, 252);
  assert.equal(report.localeCount, 11);
  for (const locale of LOCALES) {
    assert.equal(report.locales[locale].present, 252, locale + " present");
    assert.equal(report.locales[locale].missing, 0, locale + " missing");
    assert.equal(report.locales[locale].needs_review, 252, locale + " review status");
  }
});

test("audit exposes the 152 legacy French-chained records per non-French locale without misclassifying them as verified", () => {
  const report = auditThemeBetsuLocalization(records);
  assert.equal(report.legacyFrenchChainedQuestions, 152);
  assert.equal(report.japaneseSourcedQuestions, 100);
  assert.equal(report.provenance.frenchChained, 152 * 10);
  assert.equal(report.provenance.japaneseSource, 100 * 10);
  assert.equal(report.locales.en.frenchChained, 152);
  assert.equal(report.locales.en.japaneseSource, 100);
});

test("identical French strings are reported as review candidates rather than automatic translation failures", () => {
  const report = auditThemeBetsuLocalization(records);
  assert.equal(report.identicalFrenchMatches.length, 7);
  assert.ok(report.identicalFrenchMatches.every(item => item.note.includes("human review")));
});

test("audit fails visibly when a locale definition is missing or a Japanese script leaks into a non-CJK locale", () => {
  const missing = structuredClone(records);
  const first = missing.find(record => record.themeCategory === "vocabulary");
  delete first.translations.en.definition;
  const missingReport = auditThemeBetsuLocalization(missing);
  assert.equal(missingReport.errors.length, 1);
  assert.equal(missingReport.locales.en.missing, 1);

  const leaked = structuredClone(records);
  const second = leaked.find(record => record.themeCategory === "grammar");
  second.translations.es.definition = "にほんご";
  const leakedReport = auditThemeBetsuLocalization(leaked);
  assert.equal(leakedReport.scriptLeakCandidates.length, 1);
});

test("audit rejects malformed locale lists and non-array records", () => {
  assert.throws(() => auditThemeBetsuLocalization({}), /must be an array/);
  assert.throws(() => auditThemeBetsuLocalization(records, ["fr"]), /eleven supported locales/);
});
