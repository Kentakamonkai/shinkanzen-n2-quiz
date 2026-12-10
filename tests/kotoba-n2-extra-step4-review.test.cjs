"use strict";

const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { test } = require("node:test");
const { LOCALES } = require("../scripts/kotoba-question-validator.cjs");

const bank = JSON.parse(fs.readFileSync(path.join(__dirname, "..", "data", "kotoba-n2-extra.v1.json"), "utf8"));
const REVIEW_FLAGS = Object.freeze([
  "n2-extra-01-005",
  "n2-extra-02-052",
  "n2-extra-05-135"
]);

test("the three N2-extra nuance flags remain explicitly unverified in every locale", () => {
  for (const id of REVIEW_FLAGS) {
    const question = bank.find(record => record.id === id);
    assert.ok(question, "missing flagged question " + id);
    for (const locale of LOCALES) {
      const translation = question.translations[locale];
      assert.ok(translation?.prompt, id + " / " + locale + " prompt must remain available");
      assert.equal(translation.status, "needs_review", id + " / " + locale);
      assert.equal(translation.provenance?.reviewer, undefined, id + " / " + locale);
      assert.equal(translation.provenance?.reviewedAt, undefined, id + " / " + locale);
    }
  }
});
