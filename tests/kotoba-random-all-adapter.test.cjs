"use strict";
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { test } = require("node:test");
const { indexCanonicalBanks } = require("../scripts/kotoba-canonical-runtime.js");
const { createRandomAllAdapter, answerText } = require("../scripts/kotoba-random-all-adapter.js");

const root = path.resolve(__dirname, "..");
const files = ["kotoba-n2-base.v1.json", "kotoba-n2-extra.v1.json", "kotoba-n3.v1.json", "kotoba-vocabulary.v1.json", "kotoba-kanji.v1.json", "kotoba-theme-betsu.v1.json"];
const banks = files.map(file => JSON.parse(fs.readFileSync(path.join(root, "data", file), "utf8")));
const index = indexCanonicalBanks(banks);
const adapter = createRandomAllAdapter(index, banks);

test("Random All indexes all 2,019 non-N2 records by exact provenance source ID", () => {
  assert.equal(adapter.size, 2019);
});

test("N3 and vocabulary Random All projections validate exact prompt, choices and answer", () => {
  for (const bankIndex of [2, 3]) {
    for (const record of banks[bankIndex]) {
      const choices = record.choices.map(choice => choice.text);
      const question = { _canonicalSourceId: record.provenance.sourceId,
        _sourceSubject: bankIndex === 2 ? "n3" : "vocabulary",
        prompt: record.source.prompt, choices, answer: choices.indexOf(answerText(record)),
        id: "mix-" + record.id };
      const view = adapter.toDisplayQuestion(question);
      assert.equal(view._canonicalQuestionId, record.id);
      assert.equal(view.prompt, record.source.prompt);
      assert.equal(view.answer, question.answer);
      assert.deepEqual(view.choices, choices);
    }
  }
});

test("synthetic theme and kanji questions keep their generated prompt but carry canonical IDs", () => {
  for (const record of banks[4]) {
    const question = { _canonicalSourceId: record.provenance.sourceId, _sourceSubject: "kanji",
      word: record.word, reading: record.reading, example: record.source.explanation,
      prompt: "synthetic", choices: [record.reading], answer: 0 };
    assert.equal(adapter.toDisplayQuestion(question)._canonicalQuestionId, record.id);
  }
  for (const record of banks[5]) {
    let question;
    if (record.category === "vocabulary") question = { _canonicalSourceId: record.provenance.sourceId,
      _sourceSubject: "theme-betsu-vocab", term: record.term, answer: record.reading, _randomChapter: record.chapter,
      prompt: "synthetic", choices: [record.reading], };
    else if (record.category === "grammar") question = { _canonicalSourceId: record.provenance.sourceId,
      _sourceSubject: "theme-betsu-grammar", example: record.source.explanation, grammarName: record.grammarName,
      form: record.form, _randomChapter: record.chapter, answer: answerText(record),
      prompt: "synthetic", choices: [answerText(record)] };
    else question = { _canonicalSourceId: record.provenance.sourceId,
      _sourceSubject: "theme-betsu-kanji", word: record.word, answer: record.reading, group: record.group,
      _randomChapter: record.chapter, prompt: "synthetic", choices: [record.reading] };
    const view = adapter.toDisplayQuestion(question);
    assert.equal(view._canonicalQuestionId, record.id);
    assert.equal(view.prompt, "synthetic");
  }
});

test("unknown IDs return null and source mismatches fail closed", () => {
  assert.equal(adapter.toDisplayQuestion({ _sourceSubject: "n3" }), null);
  assert.throws(() => adapter.resolve({ _canonicalSourceId: "unknown", _sourceSubject: "n3" }), /Unknown Random All/);
  const record = banks[2][0];
  assert.throws(() => adapter.resolve({ _canonicalSourceId: record.provenance.sourceId,
    _sourceSubject: "n3", prompt: record.source.prompt + "改", choices: record.choices.map(x => x.text),
    answer: 0 }), /does not match its canonical source/);
});
