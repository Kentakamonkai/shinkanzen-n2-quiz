"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const bank = JSON.parse(fs.readFileSync(
  path.join(__dirname, "..", "data", "kotoba-n3.v1.json"),
  "utf8"
));
const locales = ["fr", "en", "vi", "zh-CN", "zh-TW", "ko", "es", "it", "ne", "my", "be"];
const manual = bank.filter(question => question.id.startsWith("n3-manual-"));

test("N3 manual prompts use only an explicitly available translation and never borrow French", () => {
  assert.equal(manual.length, 107);
  for (const question of manual) {
    assert.ok(question.source?.prompt?.trim(), question.id + " Japanese source prompt");
    assert.ok(question.translations?.fr?.prompt?.trim(), question.id + " French prompt");
    assert.equal(question.translations.fr.status, "needs_review");
    for (const locale of locales.filter(locale => locale !== "fr")) {
      assert.equal(question.translations?.[locale]?.prompt, undefined,
        question.id + "/" + locale + " must not silently reuse the French prompt");
    }
  }
});

test("N3 manual explanations remain distinct from sentence translations", () => {
  for (const question of manual) {
    for (const locale of locales) {
      const translation = question.translations?.[locale];
      assert.ok(translation, question.id + "/" + locale + " translation record");
      assert.ok(translation.explanation?.trim(), question.id + "/" + locale + " localized explanation");
      assert.equal(translation.status, "needs_review");
    }
  }
});
