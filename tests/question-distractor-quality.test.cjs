"use strict";

const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { test } = require("node:test");

const root = path.resolve(__dirname, "..");
const read = (name) => fs.readFileSync(path.join(root, name), "utf8");

function extractObjectQuestions(source) {
  const questions = [];
  const pattern = /"prompt":\s*"((?:\\.|[^"\\])*)",\s*"choices":\s*\[([\s\S]*?)\],\s*"answer":\s*(\d+)/g;
  let match;
  while ((match = pattern.exec(source)) !== null) {
    const choices = [...match[2].matchAll(/"((?:\\.|[^"\\])*)"/g)].map((item) => item[1]);
    questions.push({ prompt: match[1], choices, answer: Number(match[3]) });
  }
  return questions;
}

test("N2 sentence-completion distractors are complete, unique, and do not switch grammar targets", () => {
  const lines = read("data.js").split(/\r?\n/).filter((line) => line.includes('"continuation"'));
  assert.ok(lines.length > 0, "The N2 continuation bank should be covered by this audit");

  const unrelatedGrammar = /(?:次第|限り|以来|最中|一方|に際して|にあたって|に沿って|に基づいて|をめぐって|にこたえて|に限り|に限って|をはじめ|のみならず|ばかりか|つつ|とたん|うちに|に対して|に関して|にかけては|を通じて|をもとに|上で|はじめて)/;

  for (const line of lines) {
    const match = line.match(/q\(\d+,"continuation","((?:\\.|[^"\\])*)",(\[[^\]]*\]),(\d+),/);
    assert.ok(match, "Could not parse continuation question: " + line);
    const choices = JSON.parse(match[2]);
    const answer = Number(match[3]);
    assert.equal(choices.length, 4, match[1]);
    assert.equal(new Set(choices).size, 4, match[1] + " must not repeat choices");
    assert.ok(answer >= 0 && answer < choices.length, match[1] + " has an invalid answer index");
    for (let index = 0; index < choices.length; index += 1) {
      assert.match(choices[index], /[。！？]$/, match[1] + " choices must be complete sentence continuations");
      if (index !== answer) {
        assert.doesNotMatch(choices[index], unrelatedGrammar, match[1] + " distractors must not introduce another target grammar form");
      }
    }
  }
});

test("N3 and vocabulary question banks keep four distinct, valid answer choices", () => {
  for (const file of ["n3-manual-data.js", "vocabulary.js"]) {
    const questions = extractObjectQuestions(read(file));
    assert.ok(questions.length > 0, file + " should expose its question bank");
    for (const question of questions) {
      assert.equal(question.choices.length, 4, file + ": " + question.prompt);
      assert.equal(new Set(question.choices).size, 4, file + ": " + question.prompt);
      assert.ok(question.answer >= 0 && question.answer < question.choices.length, file + ": " + question.prompt);
    }
  }
});


test("N3 completion questions use phrase continuations rather than unrelated grammar targets", () => {
  const questions = extractObjectQuestions(read("n3-manual-data.js"));
  const completionMarkers = /(?:からでないと|からでなければ|てはじめて|たばかり|に限る|に対して|反面|一方で|というより|かわりに|以上|せいで|ために|によって|さえ|たとえ|にあたって|に関して|によると|わけでは|とは限らない|ことはない|ほど|くらいなら|ついでに|にとって|おかげで|せいか)/;
  const unrelatedGrammar = /(?:次第|限り|以来|最中|一方|に際して|にあたって|に沿って|に基づいて|をめぐって|にこたえて|に限り|に限って|をはじめ|のみならず|ばかりか|つつ|とたん|うちに|に対して|に関して|にかけては|を通じて|をもとに|上で|はじめて)/;
  const completionQuestions = questions.filter((question) => {
    const gap = question.prompt.indexOf("( )");
    return gap > 0 && completionMarkers.test(question.prompt.slice(0, gap));
  });
  assert.ok(completionQuestions.length > 0, "N3 should retain its grammar-in-context completion questions");
  for (const question of completionQuestions) {
    assert.equal(question.choices.length, 4, question.prompt);
    assert.ok(question.answer >= 0 && question.answer < question.choices.length, question.prompt);
    for (let index = 0; index < question.choices.length; index += 1) {
      if (index === question.answer || question.choices[index] === "どれも適切ではない") continue;
      assert.doesNotMatch(question.choices[index], unrelatedGrammar, question.prompt + " must not switch to another grammar target");
    }
  }
});

test("Theme Betsu never pads a short option pool by duplicating the correct answer", () => {
  const source = read("theme-betsu.js");
  assert.match(source, /return values\.length===4\?shuffle\(values\):\[\];/);
  assert.match(source, /\.filter\(q=>q\.choices\.length===4\)/);
  assert.match(source, /if\(choices\.length!==4\)return;out\.push\(/);
});
