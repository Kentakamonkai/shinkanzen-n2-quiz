"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const root = path.join(__dirname, "..");
const legacyContext = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(root, "n3-manual-data.js"), "utf8"), legacyContext);
const frenchContext = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(root, "n3-manual-prompt-translations-fr.js"), "utf8"), frenchContext);
const canonical = JSON.parse(fs.readFileSync(path.join(root, "data", "kotoba-n3.v1.json"), "utf8"));

const cases = {
  "n3-manual-055": {
    prompt: "パソコンがこわれてしまったために、( )ので、会議で発表できなかった。",
    choices: ["新しいのを買おう", "資料が作れなかった", "直してくれませんか", "どれも適切ではない"],
    answer: 1,
    french: "Comme l’ordinateur est tombé en panne, ( ), si bien que je n’ai pas pu faire ma présentation à la réunion."
  },
  "n3-manual-063": {
    prompt: "先生、すみません。かぜをひいてしまった( )、今日は休ませてください。",
    choices: ["ので", "のに", "のが", "どれも適切ではない"],
    answer: 0,
    french: "Excusez-moi, professeur. Comme j’ai attrapé un rhume, permettez-moi de prendre ma journée aujourd’hui."
  },
  "n3-manual-070": {
    prompt: "ああ、よかった。もしあのとき気がつくのが( )、大事になっていたかもしれない。",
    choices: ["遅いと", "遅いなら", "遅かったら", "どれも適切ではない"],
    answer: 2,
    french: "Ah, heureusement. Si je m’en étais rendu compte plus tard à ce moment-là, cela aurait pu devenir grave."
  },
  "n3-manual-079": {
    prompt: "ホームステイに( )、早く申し込みをしたほうがいいですよ。",
    choices: ["参加したのに", "参加したところで", "参加するなら", "どれも適切ではない"],
    answer: 2
  },
  "n3-manual-085": {
    prompt: "今、テレビの天気予報で見たんだけど、あしたは全国的に雨だ( )よ。",
    choices: ["らしい", "ようだ", "そうだ", "どれも適切ではない"],
    answer: 2
  },
  "n3-manual-094": {
    prompt: "わたしたち兄弟は仲がよくないことはないが、( )。",
    choices: ["いつもいっしょにいる", "いつもけんかしている", "いっしょにいることは少ない", "どれも適切ではない"],
    answer: 2
  },
  "n3-manual-096": {
    prompt: "少し寒いことは寒いが、( )。まだ我慢できるし、暖房をつけるほどではない。",
    choices: ["暖房は必要ない", "暖房を入れよう", "暖房を入れた", "どれも適切ではない"],
    answer: 0,
    french: "Il fait un peu froid, certes, mais ( ). On peut encore le supporter ; il ne fait pas assez froid pour allumer le chauffage."
  },
  "n3-manual-098": {
    prompt: "きのうのスケート大会で青木選手が優勝した( )記事が新聞に載っていた。",
    choices: ["優勝したとか", "優勝したんだって", "優勝したという", "どれも適切ではない"],
    answer: 2,
    french: "Un article indiquant que le patineur Aoki avait remporté la compétition de patinage de la veille était paru dans le journal."
  },
  "n3-manual-105": {
    prompt: "練習すればだれでもピアノが上手になる( )。何年練習しても上達しない人もいるからだ。",
    choices: ["なるに決まっている", "なるとは限らない", "ならないということだ", "どれも適切ではない"],
    answer: 1,
    french: "Même avec de l’entraînement, tout le monde ne devient pas forcément bon au piano : certaines personnes ne progressent pas, même après des années de pratique."
  }
};

test("N3 manual ambiguity fixes stay synchronized across legacy, French and canonical sources", () => {
  for (const [id, expected] of Object.entries(cases)) {
    const legacy = legacyContext.window.N3_MANUAL_QUESTIONS.find(question => question.id === id);
    const canonicalQuestion = canonical.find(question => question.id === id);
    assert.ok(legacy, id + " legacy question exists");
    assert.ok(canonicalQuestion, id + " canonical question exists");
    assert.equal(legacy.prompt, expected.prompt, id + " legacy prompt");
    assert.equal(canonicalQuestion.source.prompt, expected.prompt, id + " canonical prompt");
    assert.deepEqual(Array.from(legacy.choices), expected.choices, id + " legacy choices");
    assert.deepEqual(canonicalQuestion.choices.map(choice => choice.text), expected.choices, id + " canonical choices");
    assert.equal(legacy.answer, expected.answer, id + " legacy answer");
    assert.equal(canonicalQuestion.answer.choiceId, id + ":choice:0" + (expected.answer + 1), id + " canonical answer");
    if (expected.french) {
      assert.equal(frenchContext.window.N3_MANUAL_PROMPT_TRANSLATIONS_FR[id], expected.french, id + " French prompt");
      assert.equal(canonicalQuestion.translations.fr.prompt, expected.french, id + " canonical French prompt");
    }
  }
});
