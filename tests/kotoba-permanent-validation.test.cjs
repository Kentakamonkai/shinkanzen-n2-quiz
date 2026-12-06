"use strict";

const assert = require("node:assert/strict");
const { test } = require("node:test");
const { BANKS, loadCanonicalBanks, validateCanonicalBanks } =
  require("../scripts/validate-kotoba-canonical-banks.cjs");

test("permanent KOToba validation passes against all six committed canonical banks", () => {
  const report = validateCanonicalBanks(loadCanonicalBanks());
  assert.deepEqual(report.errors, []);
  assert.equal(report.total, 2459);
  assert.equal(report.uniqueIds, 2459);
  assert.deepEqual(report.bankCounts, BANKS.map(bank => bank.count));
});

test("permanent validation rejects a duplicate ID across different banks", () => {
  const banks = loadCanonicalBanks();
  banks[1][0] = { ...banks[1][0], id: banks[0][0].id };
  const report = validateCanonicalBanks(banks);
  assert.ok(report.errors.some(error => error.includes("duplicate global question ID")));
});

test("permanent validation rejects a missing or duplicated source identity", () => {
  const banks = loadCanonicalBanks();
  banks[2][0] = {
    ...banks[2][0],
    provenance: { ...banks[2][0].provenance, sourceId: banks[2][1].provenance.sourceId }
  };
  const report = validateCanonicalBanks(banks);
  assert.ok(report.errors.some(error => error.includes("duplicate provenance.sourceId")));
});

test("permanent validation rejects N2 base positional identity fallbacks", () => {
  const banks = loadCanonicalBanks();
  banks[0][0] = {
    ...banks[0][0],
    provenance: { ...banks[0][0].provenance, sourceId: "0" }
  };
  const report = validateCanonicalBanks(banks);
  assert.ok(report.errors.some(error => error.includes("explicit translationIndex:N")));
});

test("permanent validation rejects incorrect bank counts and unexpected question kinds", () => {
  const banks = loadCanonicalBanks();
  banks[3].pop();
  banks[4][0] = { ...banks[4][0], kind: "choice" };
  const report = validateCanonicalBanks(banks);
  assert.ok(report.errors.some(error => error.includes("expected 606 records")));
  assert.ok(report.errors.some(error => error.includes("unexpected question kind choice")));
});
