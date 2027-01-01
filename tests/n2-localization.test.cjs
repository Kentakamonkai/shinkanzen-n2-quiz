"use strict";

const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const { test } = require("node:test");

const root = path.resolve(__dirname, "..");
const read = (name) => fs.readFileSync(path.join(root, name), "utf8");
const locales = ["vi", "zh-CN", "zh-TW", "ko", "es", "it", "ne", "my", "fr", "en", "be"];

function readAssignment(source, marker) {
  const markerIndex = source.indexOf(marker);
  assert.notEqual(markerIndex, -1, "Missing assignment: " + marker);
  const equals = source.indexOf("=", markerIndex);
  let start = equals + 1;
  while (/\s/.test(source[start] || "")) start++;
  const stack = [];
  let quote = null;
  let escaped = false;
  for (let i = start; i < source.length; i++) {
    const char = source[i];
    if (quote) {
      if (escaped) escaped = false;
      else if (char === "\\") escaped = true;
      else if (char === quote) quote = null;
      continue;
    }
    if (char === '"' || char === "'") {
      quote = char;
      continue;
    }
    if (char === "{" || char === "[") stack.push(char === "{" ? "}" : "]");
    else if (char === "}" || char === "]") {
      assert.equal(stack.pop(), char, "Unbalanced data in " + marker);
      if (stack.length === 0) return JSON.parse(source.slice(start, i + 1));
    }
  }
  throw new Error("Could not parse assignment: " + marker);
}

function extractFunction(source, name) {
  const start = source.indexOf("function " + name + "(");
  assert.notEqual(start, -1, "Missing function " + name);
  const opening = source.indexOf("{", start);
  let depth = 0;
  let quote = null;
  let escaped = false;
  for (let i = opening; i < source.length; i++) {
    const char = source[i];
    if (quote) {
      if (escaped) escaped = false;
      else if (char === "\\") escaped = true;
      else if (char === quote) quote = null;
      continue;
    }
    if (char === '"' || char === "'" || char === "\`") {
      quote = char;
      continue;
    }
    if (char === "{") depth++;
    else if (char === "}") {
      depth--;
      if (depth === 0) return source.slice(start, i + 1);
    }
  }
  throw new Error("Could not extract function: " + name);
}

const extraSource = read("n2-extra-questions.js");
const baseSource = read("data.js");
const baseWindow = {};
vm.runInNewContext(baseSource, { window: baseWindow, console });
const baseQuestions = baseWindow.GRAMMAR_QUIZ_DATA.questions;
const explanationSource = read("question-explanations.js");
const translationSource = read("question-translations.js");
const appSource = read("app.js");
const indexSource = read("index.html");
const serviceWorkerSource = read("service-worker.js");

const chapters = readAssignment(extraSource, "const source");
const explanationIds = readAssignment(explanationSource, "const N2_EXPLANATION_IDS");
const explanationData = readAssignment(explanationSource, "const N2_EXPLANATIONS");
const baseTranslations = readAssignment(translationSource, "window.N2_QUESTION_TRANSLATIONS");

const chapterTranslations = {};
for (let chapter = 1; chapter <= 8; chapter++) {
  const marker = chapter === 1 ? "const EXTRA_TRANSLATIONS" : "const EXTRA_TRANSLATIONS_" + chapter;
  chapterTranslations[chapter] = readAssignment(extraSource, marker);
}

const extraQuestions = [];
for (let chapter = 1; chapter <= 8; chapter++) {
  let number = (chapter - 1) * 30 + 1;
  for (const [grammar, form, prompts] of chapters[String(chapter)]) {
    for (const prompt of prompts) {
      const id = "n2-extra-" + String(chapter).padStart(2, "0") + "-" + String(number++).padStart(3, "0");
      extraQuestions.push({
        id,
        chapter,
        grammar,
        form,
        prompt,
        translations: chapterTranslations[chapter][id]
      });
    }
  }
}

const explanationWindow = {};
vm.runInNewContext(explanationSource, { window: explanationWindow, console });
const answerWindow = { N2_QUESTION_EXPLANATIONS: explanationWindow.N2_QUESTION_EXPLANATIONS };
const context = vm.createContext({
  window: answerWindow,
  state: { lang: "fr" },
  DATA: { questions: [] },
  WHY_FR: {},
  t: (key) => key,
  isVocabularyQuestion: () => false,
  localizedVocabularyDefinition: () => "",
  localizedGloss: (id) => id
});
vm.runInContext(extractFunction(appSource, "questionExplanation"), context);
vm.runInContext(extractFunction(appSource, "canonicalQuestionTranslation"), context);
vm.runInContext(extractFunction(appSource, "localizedTranslation"), context);

test("all eight chapters contain 30 extra questions", () => {
  assert.equal(extraQuestions.length, 240);
  for (let chapter = 1; chapter <= 8; chapter++) {
    assert.equal(extraQuestions.filter((question) => question.chapter === chapter).length, 30);
  }
});

test("all N2 base questions resolve the explanation for their own grammar ID in all 11 languages", () => {
  assert.equal(baseQuestions.length, 200);
  for (const question of baseQuestions) {
    assert.ok(explanationIds.includes(question.grammar), "Missing explanation ID for " + question.id);
    for (const locale of locales) {
      context.state.lang = locale;
      assert.equal(
        context.questionExplanation(question),
        explanationWindow.N2_QUESTION_EXPLANATIONS[locale][question.grammar],
        question.id + " / " + locale + " explanation must match its grammar ID"
      );
    }
  }
  context.state.lang = "fr";
});

test("all 240 extra questions render a translation and an explanation in all 11 languages", () => {
  for (const question of extraQuestions) {
    assert.ok(question.translations, "Missing translation object: " + question.id);
    assert.ok(explanationIds.includes(question.grammar), "Missing grammar explanation ID: " + question.grammar);
    for (const locale of locales) {
      context.state.lang = locale;
      const translation = context.localizedTranslation(question);
      const explanation = context.questionExplanation(question);
      assert.equal(typeof translation, "string", question.id + " / " + locale + " translation type");
      assert.ok(translation.trim(), question.id + " / " + locale + " translation");
      assert.notEqual(translation, "translationUnavailable", question.id + " / " + locale + " fallback");
      assert.equal(typeof explanation, "string", question.id + " / " + locale + " explanation type");
      assert.ok(explanation.trim(), question.id + " / " + locale + " explanation");
      assert.notEqual(explanation, "translationUnavailable", question.id + " / " + locale + " fallback");
    }
  }
});

test("localized N2 explanations do not carry unrelated sentence-specific examples", () => {
  const unrelatedExamples = /Kyoto|京都|population|人口减少|物价上涨|call or alarm|La llamada o la alarma|meeting or other activity|while food is warm|falling population|survey results/i;
  for (const locale of locales) {
    for (const [index, explanation] of Object.values(explanationWindow.N2_QUESTION_EXPLANATIONS[locale]).entries()) {
      assert.doesNotMatch(
        explanation,
        unrelatedExamples,
        locale + " / explanation " + (index + 1) + " must remain a reusable grammar explanation"
      );
    }
  }
});

test("three questions per chapter pass the answer-block path in all 11 languages", () => {
  const sample = [];
  for (let chapter = 1; chapter <= 8; chapter++) {
    const questions = extraQuestions.filter((question) => question.chapter === chapter);
    sample.push(questions[0], questions[14], questions[29]);
  }
  assert.equal(sample.length, 24);
  for (const question of sample) {
    for (const locale of locales) {
      context.state.lang = locale;
      assert.ok(context.localizedTranslation(question).trim(), question.id + " / " + locale);
      assert.ok(context.questionExplanation(question).trim(), question.id + " / " + locale);
    }
  }
  const showAnswer = appSource.slice(appSource.indexOf("function showAnswer("), appSource.indexOf("function showAnswer(") + 6500);
  assert.ok(showAnswer.includes("localizedTranslation(question)"));
  assert.ok(showAnswer.includes("questionExplanation(question)"));
});

test("base N2 translations contain 200 entries in every language and question 88 is complete", () => {
  for (const locale of locales) {
    assert.equal(baseTranslations[locale].length, 200, locale + " base translation count");
  }
  assert.match(baseTranslations.fr[87], /Dans ce contexte/);
  assert.match(baseTranslations.fr[87], /cible ou le destinataire/);
});

test("base N2 feedback prefers each locale's grammar explanation over legacy sentence-specific examples", () => {
  const previousWhy = context.WHY_FR;
  try {
    for (const id of explanationIds) {
      context.WHY_FR = { [id]: "LEGACY_SENTENCE_SPECIFIC_EXAMPLE_" + id };
      for (const locale of locales) {
        context.state.lang = locale;
        const question = { id: "n2-base-" + id, grammar: id, prompt: "独立した確認用の文です。" };
        assert.equal(
          context.questionExplanation(question),
          explanationWindow.N2_QUESTION_EXPLANATIONS[locale][id],
          id + " / " + locale + " must use the locale-specific grammar explanation"
        );
      }
    }
  } finally {
    context.WHY_FR = previousWhy;
    context.state.lang = "fr";
  }
});

test("extra-question explanations use grammar IDs, not sentence translations", () => {
  const explanationFunction = extractFunction(appSource, "questionExplanation");
  const branchStart = explanationFunction.indexOf('if(String(question?.id||"").startsWith("n2-extra-"))');
  assert.notEqual(branchStart, -1);
  const branchEnd = explanationFunction.indexOf("\n  }", branchStart);
  const extraBranch = explanationFunction.slice(branchStart, branchEnd + 4);
  assert.ok(extraBranch.includes("explanations&&explanations[id]"));
  assert.ok(!extraBranch.includes("question.translations"));
  assert.ok(extractFunction(appSource, "localizedTranslation").includes("question.translations?.[state.lang]"));
});

test("Taiwan Traditional Chinese uses OpenCC phrase conversion with an offline fallback", () => {
  const openccTag = indexSource.indexOf("opencc-js@1.4.2/dist/umd/full.js");
  const explanationsTag = indexSource.indexOf("question-explanations.js");
  assert.ok(openccTag >= 0 && openccTag < explanationsTag);
  assert.ok(explanationSource.includes('Converter({from:"cn",to:"twp"})'));
  assert.ok(explanationSource.includes("N2_TO_TRAD[ch]||ch"));
  assert.equal(Object.keys(explanationWindow.N2_QUESTION_EXPLANATIONS["zh-TW"]).length, 41);
  assert.match(serviceWorkerSource, /const CACHE_NAME\s*=\s*"akamonkai-study-pwa-v\d+"/);
});

test("chapter 4 wording and translations preserve the intended grammar meanings", () => {
  const spring = extraQuestions.find((question) => question.id === "n2-extra-04-095");
  assert.match(spring.prompt, /秋や冬にも/);
  assert.match(spring.translations.fr, /automne et en hiver/);
  assert.match(spring.translations["zh-CN"], /秋季和冬季/);
  assert.match(spring.translations["zh-TW"], /秋季和冬季/);
  assert.match(spring.translations.vi, /mùa thu và mùa đông/);

  const school = chapterTranslations[4]["n2-extra-04-092"];
  assert.match(school["zh-CN"], /其中包括日本学生/);
  assert.match(school["zh-TW"], /其中包括日本學生/);

  const amount = extraQuestions.find((question) => question.id === "n2-extra-04-119");
  assert.match(amount.prompt, /資料/);
  assert.match(amount.translations.fr, /autant de documents/);
  assert.match(amount.translations["zh-CN"], /所需数量/);
  assert.match(amount.translations["zh-TW"], /所需數量/);
});
