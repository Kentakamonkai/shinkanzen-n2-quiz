"use strict";

const assert = require("node:assert/strict");
const { test } = require("node:test");
const { BANKS, loadCanonicalBanks } = require("../scripts/validate-kotoba-canonical-banks.cjs");
const { auditTranslationDuplicates } = require("../scripts/audit-kotoba-translation-duplicates.cjs");

test("duplicate audit classifies all repeated translation text without failing the bank", () => {
  const report = auditTranslationDuplicates(loadCanonicalBanks());
  assert.equal(report.totalQuestions, 2600);
  assert.equal(report.duplicateGroups, report.banks.reduce((sum, bank) => sum + bank.duplicateGroups, 0));
  assert.equal(assert.ok(report.duplicateRecords > 5056));
  assert.equal(report.sameSourcePromptGroups, 0);
  assert.equal(assert.ok(report.differentSourcePromptGroups >= 1671));
  assert.equal(report.banks.length, BANKS.length);
});

test("duplicate audit preserves the known bank-level signals", () => {
  const report = auditTranslationDuplicates(loadCanonicalBanks());
  const byFile = Object.fromEntries(report.banks.map(bank => [bank.file, bank]));

  assert.equal(byFile["kotoba-n2-base.v1.json"].duplicateGroups, 0);
  assert.equal(byFile["kotoba-n2-extra.v1.json"].duplicateGroups, 0);
  assert.equal(byFile["kotoba-n3.v1.json"].duplicateGroups, 1601);
  assert.equal(byFile["kotoba-vocabulary.v1.json"].duplicateGroups, 49);
  assert.equal(byFile["kotoba-kanji.v1.json"].duplicateGroups, 0);
  assert.equal(byFile["kotoba-theme-betsu.v1.json"].duplicateGroups, 343);
  assert.equal(byFile["kotoba-theme-betsu.v1.json"].locales.fr.fields.definition.differentSourcePromptGroups, 343);
});

test("duplicate audit distinguishes repeated text with identical and different Japanese source prompts", () => {
  const banks = [[], [], [], [], [], []];
  banks[0] = [
    { id: "a", source: { prompt: "日本語の文" }, translations: { fr: { prompt: "Même phrase" } } },
    { id: "b", source: { prompt: "日本語の文" }, translations: { fr: { prompt: "Même phrase" } } },
    { id: "c", source: { prompt: "別の日本語" }, translations: { fr: { prompt: "Même phrase" } } },
    { id: "d", source: { prompt: "同じ例文" }, translations: { fr: { prompt: "Autre phrase" } } },
    { id: "e", source: { prompt: "同じ例文" }, translations: { fr: { prompt: "Autre phrase" } } }
  ];
  const report = auditTranslationDuplicates(banks, ["fr"]);
  const field = report.banks[0].locales.fr.fields.prompt;
  assert.equal(field.duplicateGroups, 2);
  assert.equal(field.duplicateRecords, 5);
  assert.equal(field.sameSourcePromptGroups, 1);
  assert.equal(field.differentSourcePromptGroups, 1);
  assert.equal(field.examples[0].sourcePromptCount, 2);
  assert.equal(field.examples[1].sourcePromptCount, 1);
});

test("duplicate audit normalizes Unicode and whitespace before grouping", () => {
  const banks = [[], [], [], [], [], []];
  banks[0] = [
    { id: "a", source: { prompt: "一" }, translations: { fr: { prompt: "café" } } },
    { id: "b", source: { prompt: "二" }, translations: { fr: { prompt: "cafe\u0301  " } } }
  ];
  const report = auditTranslationDuplicates(banks, ["fr"]);
  assert.equal(report.banks[0].locales.fr.fields.prompt.duplicateGroups, 1);
});
