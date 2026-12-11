"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const root = path.join(__dirname, "..");
const legacyContext = { window: {} };
vm.runInNewContext(
  fs.readFileSync(path.join(root, "n3-manual-data.js"), "utf8"),
  legacyContext
);
const frenchContext = { window: {} };
vm.runInNewContext(
  fs.readFileSync(path.join(root, "n3-manual-prompt-translations-fr.js"), "utf8"),
  frenchContext
);
const canonical = JSON.parse(
  fs.readFileSync(path.join(root, "data", "kotoba-n3.v1.json"), "utf8")
);

test("N3 manual 098 makes the written という construction unambiguous across sources", () => {
  const id = "n3-manual-098";
  const expectedPrompt = "きのうのスケート大会で青木選手が優勝した( )記事が新聞に載っていた。";
  const expectedFrench = "Un article indiquant que le patineur Aoki avait remporté la compétition de patinage de la veille était paru dans le journal.";
  const legacy = legacyContext.window.N3_MANUAL_QUESTIONS.find(question => question.id === id);
  const canonicalQuestion = canonical.find(question => question.id === id);

  assert.ok(legacy, "legacy manual question exists");
  assert.ok(canonicalQuestion, "canonical manual question exists");
  assert.equal(legacy.prompt, expectedPrompt);
  assert.equal(canonicalQuestion.source.prompt, expectedPrompt);
  assert.equal(frenchContext.window.N3_MANUAL_PROMPT_TRANSLATIONS_FR[id], expectedFrench);
  assert.equal(canonicalQuestion.translations.fr.prompt, expectedFrench);
  assert.deepEqual(Array.from(legacy.choices), [
    "優勝したとか",
    "優勝したんだって",
    "優勝したという",
    "どれも適切ではない"
  ]);
  assert.equal(legacy.answer, 2);
  assert.equal(canonicalQuestion.answer.choiceId, id + ":choice:03");
});
