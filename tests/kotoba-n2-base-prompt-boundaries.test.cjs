"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const bank = JSON.parse(fs.readFileSync(
  path.join(__dirname, "..", "data", "kotoba-n2-base.v1.json"),
  "utf8"
));
const question = bank.find(item => item.id === "n2-base-004");

test("n2-base-004 localized prompts do not reveal the answer choice", () => {
  assert.ok(question, "canonical question must exist");
  assert.equal(question.source.prompt, "空が急に暗くなったかと思うと、");
  assert.equal(question.choices.find(choice => choice.id === question.answer.choiceId).text, "雨が降り始めた。");
  const expectedLocales = ["fr", "en", "vi", "zh-CN", "zh-TW", "ko", "es", "it", "ne", "my", "be"];
  assert.deepEqual(Object.keys(question.translations).sort(), [...expectedLocales].sort());
  for (const locale of expectedLocales) {
    const prompt = question.translations[locale].prompt;
    assert.ok(typeof prompt === "string" && prompt.trim(), locale + " prompt must exist");
    assert.ok(!/雨が降り始めた|雨就开始下了|雨就開始下了|began to rain|started to rain|empieza a llover|cominciato a piovere|मौसम.*पानी पर्न थाल्यो|မိုးစတင်ရွာလာ|почаўся дождж|mưa bắt đầu rơi/i.test(prompt),
      locale + " prompt must not disclose that it started raining");
  }
});


test("n2-base-008 localized prompts do not reveal the answer choice", () => {
  const question = bank.find(item => item.id === "n2-base-008");
  assert.ok(question, "canonical question must exist");
  assert.equal(question.source.prompt, "彼は椅子に座ったかと思ったら、");
  assert.equal(question.choices.find(choice => choice.id === question.answer.choiceId).text, "もう眠ってしまった。");
  const expectedLocales = ["fr","en","vi","zh-CN","zh-TW","ko","es","it","ne","my","be"];
  assert.deepEqual(Object.keys(question.translations).sort(), [...expectedLocales].sort());
  for (const locale of expectedLocales) {
    const prompt = question.translations[locale].prompt;
    assert.ok(typeof prompt === "string" && prompt.trim(), locale + " prompt must exist");
    assert.ok(!/眠ってしまった|fell asleep|se durmió|se quedó dormido|addormentat|निदायो|အိပ်ပျော်သွား|заснуў|ngủ thiếp đi|睡着了|잠들어 버렸다/i.test(prompt),
      locale + " prompt must not disclose that the character fell asleep");
    assert.equal(question.translations[locale].status, "needs_review", locale + " must remain pending human review");
  }
});
