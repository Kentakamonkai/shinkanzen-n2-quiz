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
const generated = bank.filter(question => question.provenance?.sourceFile === "n3-data.js");

test("all generated N3 questions retain a usable prompt in every supported locale", () => {
  assert.equal(generated.length, 293);
  for (const question of generated) {
    assert.ok(question.source?.prompt?.trim(), question.id + " Japanese source prompt");
    assert.deepEqual(Object.keys(question.translations || {}).sort(), [...locales].sort(), question.id + " locale set");
    for (const locale of locales) {
      const translation = question.translations[locale];
      assert.ok(translation?.prompt?.trim(), question.id + "/" + locale + " localized prompt");
      assert.equal(translation.status, "needs_review", question.id + "/" + locale + " must not be auto-certified");
      assert.doesNotMatch(translation.prompt, /\\{[a-zA-Z][a-zA-Z0-9_-]*\\}/, question.id + "/" + locale + " must not expose an unresolved template token");
    }
  }
});

test("generated N3 canonical IDs are unique and the generated/manual split stays explicit", () => {
  const ids = generated.map(question => question.id);
  assert.equal(new Set(ids).size, generated.length);
  assert.ok(bank.some(question => question.id === "n3-manual-001"));
  assert.ok(bank.some(question => question.id === "n3-manual-107"));
});
