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

test("review inventory covers every canonical question, locale, and applicable field", () => {
  const rows = buildReviewInventory(loadCanonicalBanks());
  const summary = summarizeReviewInventory(rows);
  assert.equal(rows.length, 31449);
  assert.equal(rows.length, summary.present + summary.missing);
  assert.equal(summary.present, 19389);
  assert.equal(summary.missing, 12060);
  assert.equal(Object.keys(summary.byBank).length, BANKS.length);
  assert.equal(Object.keys(summary.byLocale).length, LOCALES.length);
});

test("review inventory separates N3 manual prompt gaps from existing explanations", () => {
  const rows = buildReviewInventory(loadCanonicalBanks());
  const prompt = rows.find(row => row.bank === "n3" && row.question_id === "n3-manual-001" &&
    row.locale === "en" && row.field === "prompt");
  const explanation = rows.find(row => row.bank === "n3" && row.question_id === "n3-manual-001" &&
    row.locale === "en" && row.field === "explanation");
  assert.ok(prompt);
  assert.ok(explanation);
  assert.equal(prompt.field_status, "missing");
  assert.equal(explanation.field_status, "present");
});

test("review inventory marks absent kanji explanations without inventing translations", () => {
  const row = buildReviewInventory(loadCanonicalBanks()).find(item =>
    item.bank === "kanji" && item.locale === "fr" && item.field === "explanation");
  assert.ok(row);
  assert.equal(row.field_status, "missing");
  assert.equal(row.translation_status, "missing_translation");
});

test("CSV output escapes delimiters and preserves missing markers", () => {
  const csv = renderReviewInventoryCsv([{
    bank: 'bank,"quoted"',
    question_id: "q-1",
    locale: "fr",
    field: "prompt",
    field_status: "missing",
    translation_status: "needs_review",
    reviewer: "",
    reviewed_at: ""
  }]);
  assert.match(csv, /"bank,""quoted"""/);
  assert.match(csv, /,missing,needs_review,,/);
  assert.ok(csv.endsWith("\n"));
});
