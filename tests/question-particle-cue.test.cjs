"use strict";

const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { test } = require("node:test");

const root = path.join(__dirname, "..", "data");
const banks = [
  "kotoba-n2-base.v1.json",
  "kotoba-n2-extra.v1.json",
  "kotoba-n3.v1.json",
  "kotoba-vocabulary.v1.json",
  "kotoba-kanji.v1.json",
  "kotoba-theme-betsu.v1.json"
].map(file => JSON.parse(fs.readFileSync(path.join(root, file), "utf8")));
const byId = new Map(banks.flat().map(question => [question.id, question]));

function selectedText(question) {
  return question.choices.find(choice => choice.id === question.answer.choiceId)?.text;
}

function particleCue(question) {
  const match = /[（(][　 ]+[）)]/.exec(question.source?.prompt || "");
  if (!match) return [];
  const tail = question.source.prompt.slice(match.index + match[0].length)
    .replace(/^[、。，．！？!?\s　]*/, "");
  const cues = [];
  for (const choice of question.choices || []) {
    for (const particle of ["に", "だ", "は", "と"]) {
      if (!tail.startsWith(particle) || !choice.text.endsWith(particle)) continue;
      // ずっと, きっと and lexical あと do not end in the conjunctive particle と.
      if (particle === "と" && /(?:っと|あと)$/.test(choice.text)) continue;
      cues.push({ id: question.id, choice: choice.text, particle });
    }
  }
  return cues;
}

test("no answer choice repeats a particle already printed after the blank", () => {
  const cues = banks.flat().flatMap(particleCue);
  assert.deepEqual(cues, []);
});

test("the audited answer keys remain aligned after removing particle cues", () => {
  for (const id of ["n2-extra-02-032", "n2-extra-02-033", "n2-extra-02-034", "n2-extra-02-035"]) {
    assert.equal(selectedText(byId.get(id)), "最中", id);
  }
  for (const id of ["n2-extra-08-235", "n2-extra-08-236", "n2-extra-08-238", "n2-extra-08-240", "n2-base-093"]) {
    assert.equal(selectedText(byId.get(id)), "向けに", id);
  }
  assert.equal(selectedText(byId.get("n3-2-new-10")), "によっては");
  for (const id of ["n3-2-new-31", "n3-2-new-32", "n3-2-new-33"]) {
    assert.equal(selectedText(byId.get(id)), "とおりに", id);
  }
  assert.equal(selectedText(byId.get("w3d4_030")), "熱中すると");
});
