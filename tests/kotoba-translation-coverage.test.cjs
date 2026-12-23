"use strict";

const assert = require("node:assert/strict");
const { test } = require("node:test");
const { LOCALES } = require("../scripts/kotoba-question-validator.cjs");
const { BANKS, loadCanonicalBanks } = require("../scripts/validate-kotoba-canonical-banks.cjs");
const { summarizeTranslationCoverage } = require("../scripts/report-kotoba-translation-coverage.cjs");

test("translation coverage report accounts for every question and locale slot", () => {
  const report = summarizeTranslationCoverage(loadCanonicalBanks());
  assert.equal(report.totalQuestions, 2600);
  assert.equal(report.totalLocaleSlots, 2600 * LOCALES.length);
  assert.equal(report.totalPresent + report.totalMissing, report.totalLocaleSlots);
  assert.equal(report.totalVerified + report.totalNeedsReview + report.totalDraft + report.totalRejected, report.totalPresent);
  assert.equal(report.banks.length, BANKS.length);
});

test("coverage report preserves known missing translation cases without inventing content", () => {
  const report = summarizeTranslationCoverage(loadCanonicalBanks());
  const byFile = Object.fromEntries(report.banks.map(bank => [bank.file, bank]));

  assert.equal(byFile["kotoba-vocabulary.v1.json"].locales.fr.missing, 0);
  assert.equal(byFile["kotoba-vocabulary.v1.json"].locales.fr.needs_review, 606);
  assert.equal(byFile["kotoba-kanji.v1.json"].locales.es.present, 1);
  assert.equal(byFile["kotoba-kanji.v1.json"].locales.fr.missing, 773);
  assert.equal(byFile["kotoba-theme-betsu.v1.json"].locales.fr.present, 252);
  assert.equal(byFile["kotoba-theme-betsu.v1.json"].locales.fr.missing, 129);
});

test("coverage report treats repeated text as a review signal, not a validation failure", () => {
  const report = summarizeTranslationCoverage(loadCanonicalBanks());
  const n3French = report.banks.find(bank => bank.file === "kotoba-n3.v1.json").locales.fr;
  assert.ok(n3French.duplicateText.prompt.groups > 0);
  assert.ok(n3French.duplicateText.prompt.sampleQuestionIds.length > 0);
  assert.equal(report.totalVerified, 0);
});
