"use strict";
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { test } = require("node:test");
const vm = require("node:vm");
const { indexCanonicalBanks } = require("../scripts/kotoba-canonical-runtime.js");
const { createThemeBetsuAdapter } = require("../scripts/kotoba-theme-betsu-adapter.js");

const ROOT = path.resolve(__dirname, "..");
const BANK_FILES = ["kotoba-n2-base.v1.json", "kotoba-n2-extra.v1.json", "kotoba-n3.v1.json", "kotoba-vocabulary.v1.json", "kotoba-kanji.v1.json", "kotoba-theme-betsu.v1.json"];
function loadBanks() { return BANK_FILES.map(file => JSON.parse(fs.readFileSync(path.join(ROOT, "data", file), "utf8"))); }

test("the theme-betsu adapter indexes all 381 canonical records by explicit legacy source ID", () => {
  const banks = loadBanks(), index = indexCanonicalBanks(banks), bank = banks[5];
  const adapter = createThemeBetsuAdapter(index, bank);
  assert.equal(adapter.size, 381);
  assert.deepEqual(adapter.categoryCounts, { vocabulary: 179, grammar: 73, kanji: 129 });
  for (const record of bank) {
    const expectedAnswer = record.answer.text || record.choices.find(choice => choice.id === record.answer.choiceId).text;
    const question = {
      _canonicalSourceId: record.provenance.sourceId,
      chapter: record.chapter,
      prompt: record.source.prompt,
      answer: expectedAnswer,
      choices: record.kind === "choice" ? record.choices.map(choice => choice.text) : [],
      term: record.term,
      example: record.source.explanation,
      grammarName: record.grammarName,
      form: record.form,
      group: record.group
    };
    const resolved = adapter.resolve(question, record.category);
    assert.equal(resolved, record);
    const displayed = adapter.toDisplayQuestion(question, record.category);
    assert.equal(displayed.canonicalId, record.id);
    assert.equal(displayed.prompt, record.source.prompt);
    assert.equal(displayed.answer, expectedAnswer);
  }
});

test("the adapter preserves randomized legacy choice order and existing question identity", () => {
  const banks = loadBanks(), index = indexCanonicalBanks(banks), bank = banks[5];
  const adapter = createThemeBetsuAdapter(index, bank);
  const record = bank.find(item => item.category === "vocabulary");
  const choices = record.choices.map(choice => choice.text).reverse();
  const answer = record.choices.find(choice => choice.id === record.answer.choiceId).text;
  const legacy = { id: "theme-vocab-legacy-id", _canonicalSourceId: record.provenance.sourceId,
    chapter: record.chapter, prompt: record.source.prompt, answer, choices, term: record.term };
  const displayed = adapter.toDisplayQuestion(legacy, "vocabulary");
  assert.deepEqual(displayed.choices, choices);
  assert.equal(displayed.id, legacy.id);
  assert.equal(displayed.canonicalId, record.id);
});

test("unknown identities return null and changed canonical source content fails closed", () => {
  const banks = loadBanks(), index = indexCanonicalBanks(banks), bank = banks[5];
  const adapter = createThemeBetsuAdapter(index, bank);
  assert.equal(adapter.resolve({ _canonicalSourceId: "not-a-source" }, "vocabulary"), null);
  const record = bank.find(item => item.category === "grammar");
  const legacy = { _canonicalSourceId: record.provenance.sourceId, chapter: record.chapter,
    prompt: record.source.prompt + "改", answer: record.choices.find(choice => choice.id === record.answer.choiceId).text,
    choices: record.choices.map(choice => choice.text), example: record.source.explanation,
    grammarName: record.grammarName, form: record.form };
  assert.throws(() => adapter.resolve(legacy, "grammar"), /does not match its canonical source/);
});

test("the adapter rejects incomplete, duplicate, or wrong-module canonical inputs", () => {
  const banks = loadBanks(), index = indexCanonicalBanks(banks), bank = banks[5];
  assert.throws(() => createThemeBetsuAdapter(index, bank.slice(1)), /381/);
  const duplicate = [...bank, bank[0]];
  assert.throws(() => createThemeBetsuAdapter(index, duplicate), /381/);
  const wrongBank = bank.map(record => ({ ...record, module: "語彙" }));
  const wrongIndex = indexCanonicalBanks([wrongBank]);
  assert.throws(() => createThemeBetsuAdapter(wrongIndex, wrongBank), /Invalid canonical/);
});

test("all canonical source IDs point to their exact legacy source rows", () => {
  const source = fs.readFileSync(path.join(ROOT, "theme-betsu-data.js"), "utf8");
  const sandbox = { window: {} };
  vm.runInNewContext(source, sandbox);
  const data = sandbox.window.THEME_BETSU_DATA;
  const chapterSandbox = { window: sandbox.window };
  vm.runInNewContext(fs.readFileSync(path.join(ROOT, "theme-betsu-chapters-6-7.js"), "utf8"), chapterSandbox);
  const chapter = sandbox.window.THEME_BETSU_CHAPTERS_6_7;
  const extended = { vocabulary: data.vocabulary, grammar: data.grammar, kanji: data.kanji };
  const chapterRows = { vocabulary: chapter.vocabulary, grammar: chapter.grammar, kanji: chapter.kanji };
  const bank = loadBanks()[5];
  for (const record of bank) {
    const sourceId = record.provenance.sourceId;
    if (record.category === "vocabulary") {
      const match = /^vocabulary-(\d+)-(\d+)$/.exec(sourceId);
      assert.ok(match, sourceId);
      const row = Number(match[1]) > 5 ? chapterRows.vocabulary[Number(match[2]) - 110] : extended.vocabulary[Number(match[2]) - 1];
      assert.ok(row, sourceId);
      assert.equal(row[0], record.chapter);
      assert.equal(row[1], record.term);
    } else if (record.category === "grammar") {
      const match = /^grammar-(\d+)-(\d+)-example-(\d+)$/.exec(sourceId);
      assert.ok(match, sourceId);
      const row = Number(match[1]) > 5 ? chapterRows.grammar[Number(match[2]) - 22] : extended.grammar[Number(match[2]) - 1];
      assert.ok(row, sourceId);
      assert.equal(row[0], record.chapter);
      assert.equal(row[1], record.grammarName);
      assert.equal(row[3], record.form);
      assert.equal(row[4][Number(match[3]) - 1], record.source.explanation);
    } else {
      const match = /^kanji-(\d+)-(\d+)$/.exec(sourceId);
      assert.ok(match, sourceId);
      const row = Number(match[1]) > 5 ? chapterRows.kanji[Number(match[2]) - 89] : extended.kanji[Number(match[2]) - 1];
      assert.ok(row, sourceId);
      assert.equal(row[0], record.chapter);
      assert.equal(row[1], record.word);
      assert.equal(row[2], record.reading);
      assert.equal(row[3], record.group);
    }
  }
});
