"use strict";

const assert = require("node:assert/strict");
const { test } = require("node:test");
const { loadCanonicalBanks } = require("../scripts/validate-kotoba-canonical-banks.cjs");
const { validateImportProvenance } = require("../scripts/validate-kotoba-import-provenance.cjs");

function fixture() {
  return loadCanonicalBanks();
}

test("import provenance policy accepts all six canonical banks", () => {
  const report = validateImportProvenance(fixture());
  assert.deepEqual(report.errors, []);
  assert.equal(report.totals.records, 2459);
  assert.equal(report.totals.sourceFiles, 2459);
  assert.equal(report.totals.sourceIds, 2459);
});

test("import provenance policy rejects a source file not audited for its bank", () => {
  const banks = fixture();
  banks[3][0].provenance.sourceFile = "unknown-import.js";
  const report = validateImportProvenance(banks);
  assert.ok(report.errors.some(error => error.includes("sourceFile: must match a known source file")));
});

test("import provenance policy rejects positional and malformed source identities", () => {
  const banks = fixture();
  banks[1][0].provenance.sourceId = "0";
  const report = validateImportProvenance(banks);
  assert.ok(report.errors.some(error => error.includes("sourceId: does not match the bank's explicit source identity format")));
});

test("import provenance policy rejects duplicate source identities", () => {
  const banks = fixture();
  banks[2][1].provenance.sourceId = banks[2][0].provenance.sourceId;
  const report = validateImportProvenance(banks);
  assert.ok(report.errors.some(error => error.includes("duplicate source identity")));
});

test("import provenance policy rejects unknown source-file/identity pairings", () => {
  const banks = fixture();
  banks[4][0].provenance.sourceFile = "kanji-study-data.js";
  banks[4][0].provenance.sourceId = "n3-manual-1";
  const report = validateImportProvenance(banks);
  assert.ok(report.errors.some(error => error.includes("sourceId: does not match the bank's explicit source identity format")));
});
