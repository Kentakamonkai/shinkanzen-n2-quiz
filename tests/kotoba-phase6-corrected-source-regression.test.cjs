"use strict";

const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { test } = require("node:test");

const root = path.resolve(__dirname, "..");
const readJson = (name) => JSON.parse(fs.readFileSync(path.join(root, name), "utf8"));
const read = (name) => fs.readFileSync(path.join(root, name), "utf8");
const byId = (items, id) => {
  const matches = items.filter(item => item.id === id);
  assert.equal(matches.length, 1, "Expected exactly one canonical question/card: " + id);
  return matches[0];
};

test("corrected N2-extra and N3 distractors remain aligned with their intended answer in canonical data", () => {
  const n2 = byId(readJson("data/kotoba-n2-extra.v1.json"), "n2-extra-06-171");
  assert.deepEqual(n2.choices.map(choice => choice.text), ["ばかりか", "はもとより", "に限って", "のみならず"]);
  assert.equal(n2.answer.choiceId, "n2-extra-06-171:choice:02");

  const n3 = readJson("data/kotoba-n3.v1.json");
  for (const id of ["n3-4-new-07", "n3-4-new-08", "n3-4-new-09"]) {
    const question = byId(n3, id);
    assert.deepEqual(question.choices.map(choice => choice.text), ["反面", "に対して", "というより", "ついでに"]);
    assert.equal(question.answer.choiceId, id + ":choice:01");
  }
});

test("corrected N2-extra and N3 distractors are synchronized with legacy runtime data", () => {
  const n2Corrections = read("n2-extra-question-corrections.js");
  assert.match(n2Corrections, /"n2-extra-06-171"\s*:\s*\{\s*choices\s*:\s*\["ばかりか",\s*"はもとより",\s*"に限って",\s*"のみならず"\]/);

  const n3Runtime = read("n3-data.js");
  for (const id of ["n3-4-new-07", "n3-4-new-08", "n3-4-new-09"]) {
    const block = n3Runtime.slice(n3Runtime.indexOf(id), n3Runtime.indexOf(id) + 1600);
    assert.ok(block.includes('"ついでに"'), id + " should use the corrected distractor in runtime");
  }
});

test("一昨日 and 一昨年 readings stay consistent between canonical and legacy kanji data", () => {
  const canonical = readJson("data/kotoba-kanji.v1.json");
  const expected = new Map([["一昨日", "いっさくじつ"], ["一昨年", "いっさくねん"]]);
  const legacy = read("kanji-study-data-1-90.js");
  for (const [word, reading] of expected) {
    const card = canonical.find(item => item.word === word && item.step === 2 && item.number === 87);
    assert.ok(card, "Missing canonical card " + word);
    assert.equal(card.reading, reading);
    const index = legacy.indexOf('"word": "' + word + '"');
    assert.notEqual(index, -1, "Missing legacy card " + word);
    const block = legacy.slice(index, index + 260);
    assert.match(block, new RegExp('"reading":\\s*"' + reading + '"'));
  }
});
