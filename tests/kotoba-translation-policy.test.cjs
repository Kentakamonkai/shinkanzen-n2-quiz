"use strict";

const assert = require("node:assert/strict");
const { test } = require("node:test");
const { BANKS, loadCanonicalBanks } = require("../scripts/validate-kotoba-canonical-banks.cjs");
const { validateTranslationPolicy } = require("../scripts/validate-kotoba-translation-policy.cjs");

function fixture() {
  const banks = loadCanonicalBanks();
  return banks;
}

test("translation policy accepts all current canonical translations without changing them", () => {
  const report = validateTranslationPolicy(fixture());
  assert.deepEqual(report.errors, []);
  assert.equal(report.totals.translations, 16059);
  assert.equal(report.totals.needs_review, 16059);
  assert.equal(report.totals.verified, 0);
  assert.equal(report.totals.draft, 0);
  assert.equal(report.totals.rejected, 0);
});

test("translation policy rejects unsupported locale codes and unknown properties", () => {
  const banks = fixture();
  const translation = banks[0][0].translations.fr;
  banks[0][0].translations.xx = { ...translation };
  translation.unexpected = "not part of the translation schema";
  const report = validateTranslationPolicy(banks);
  assert.ok(report.errors.some(error => error.includes("unsupported locale code")));
  assert.ok(report.errors.some(error => error.includes("unknown translation property")));
});

test("translation policy requires a known status and source provenance", () => {
  const banks = fixture();
  banks[0][0].translations.fr.status = "approved";
  banks[0][0].translations.fr.provenance.source = " ";
  const report = validateTranslationPolicy(banks);
  assert.ok(report.errors.some(error => error.includes("must be one of draft, needs_review, verified, rejected")));
  assert.ok(report.errors.some(error => error.includes("requires a non-empty source string")));
});

test("translation policy rejects empty or wrongly typed content fields", () => {
  const banks = fixture();
  banks[0][0].translations.fr.prompt = "   ";
  banks[0][1].translations.fr.prompt = { text: "bad shape" };
  const report = validateTranslationPolicy(banks);
  assert.ok(report.errors.some(error => error.includes("must contain at least one non-empty content field")));
  assert.ok(report.errors.some(error => error.includes("must be a non-empty string when provided")));
});

test("translation policy rejects content fields outside each bank's established schema", () => {
  const banks = fixture();
  banks[3][0].translations.fr.prompt = "unexpected prompt field for vocabulary";
  const report = validateTranslationPolicy(banks);
  assert.ok(report.errors.some(error => error.includes("field is not part of this bank's observed translation schema")));
});

test("verified translations require reviewer and a timezone-qualified ISO timestamp", () => {
  const banks = fixture();
  const translation = banks[0][0].translations.fr;
  translation.status = "verified";
  translation.provenance.reviewer = "reviewer";
  translation.provenance.reviewedAt = "not-a-date";
  let report = validateTranslationPolicy(banks);
  assert.ok(report.errors.some(error => error.includes("ISO 8601 timestamp with timezone")));

  translation.provenance.reviewedAt = "2026-12-06T12:00:00Z";
  report = validateTranslationPolicy(banks);
  assert.deepEqual(report.errors, []);
  assert.equal(report.totals.verified, 1);
});

test("non-verified translations cannot carry verified-review metadata", () => {
  const banks = fixture();
  banks[0][0].translations.fr.provenance.reviewer = "reviewer";
  banks[0][0].translations.fr.provenance.reviewedAt = "2026-12-06T12:00:00Z";
  const report = validateTranslationPolicy(banks);
  assert.ok(report.errors.some(error => error.includes("reserved for verified translations")));
});

test("localized choices must reference existing canonical choice IDs", () => {
  const banks = fixture();
  banks[0][0].translations.fr.choices = {
    "n2-base-001:choice:unknown": "choix"
  };
  const report = validateTranslationPolicy(banks);
  assert.ok(report.errors.some(error => error.includes("unknown canonical choice ID")));
});

test("policy validator expects all six canonical banks in their documented order", () => {
  assert.throws(() => validateTranslationPolicy(BANKS.slice(0, 5).map(() => [])), /exactly six/);
});
