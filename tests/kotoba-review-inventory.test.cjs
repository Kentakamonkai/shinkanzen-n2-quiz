"use strict";

const assert = require("node:assert/strict");
const { test } = require("node:test");
const { LOCALES } = require("../scripts/kotoba-question-validator.cjs");
const { BANKS, loadCanonicalBanks } = require("../scripts/validate-kotoba-canonical-banks.cjs");
const {
  buildReviewInventory,
  renderReviewInventoryCsv,
  summarizeReviewInventory
} = require("../scripts/export-kotoba-review-inventory.cjs");

test("review inventory covers every canonical question and locale", () => {
  const rows = buildReviewInventory(loadCanonicalBanks());
  const summary = summarizeReviewInventory(rows);
  assert.equal(rows.length, 2459 * LOCALES.length);
  assert.equal(summary.reviewUnits, 31449);
  assert.equal(summary.present, 19367);
  assert.equal(summary.missing, 12082);
  assert.equal(summary.present + summary.missing, summary.reviewUnits);
  assert.equal(Object.keys(summary.byBank).length, BANKS.length);
  assert.equal(Object.keys(summary.byLocale).length, LOCALES.length);
});

test("review inventory distinguishes absent fields from fields outside a bank's scope", () => {
  const rows = buildReviewInventory(loadCanonicalBanks());
  const n3Manual = rows.find(row => row.bank_file === "kotoba-n3.v1.json" &&
    row.question_id.includes("manual") && row.locale === "fr");
  assert.ok(n3Manual);
  assert.equal(n3Manual.prompt_status, "missing");
  assert.equal(n3Manual.explanation_status, "present");
  assert.equal(n3Manual.definition_status, "not_applicable");

  const kanjiFrench = rows.find(row => row.bank_file === "kotoba-kanji.v1.json" && row.locale === "fr");
  assert.ok(kanjiFrench);
  assert.equal(kanjiFrench.explanation_status, "missing");
  assert.equal(kanjiFrench.prompt_status, "not_applicable");
});

test("CSV output escapes delimiters and preserves explicit missing markers", () => {
  const csv = renderReviewInventoryCsv([{
    bank_file: 'bank,"quoted".json',
    question_id: "q-1",
    module: "文法N2",
    category: "",
    kind: "choice",
    locale: "fr",
    translation_status: "needs_review",
    translation_source: "",
    reviewer: "",
    reviewed_at: "",
    source_prompt: '日本語, "source"',
    source_explanation: "",
    source_lexeme: "",
    source_reading: "",
    source_form: "",
    prompt_status: "missing",
    prompt_value: "",
    definition_status: "not_applicable",
    definition_value: "",
    explanation_status: "not_applicable",
    explanation_value: "",
    example_status: "not_applicable",
    example_value: "",
    reading_status: "not_applicable",
    reading_value: "",
    term_status: "not_applicable",
    term_value: ""
  }]);
  assert.match(csv, /"bank,""quoted""\.json"/);
  assert.match(csv, /"日本語, ""source"""/);
  assert.match(csv, /,missing,,not_applicable,/);
});
