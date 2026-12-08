"use strict";
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const { test } = require("node:test");
const { adaptLegacyCollection } = require("../scripts/kotoba-question-adapter.cjs");
const { validateQuestionCollection } = require("../scripts/kotoba-question-validator.cjs");
const root = path.resolve(__dirname, "..");
const read = name => fs.readFileSync(path.join(root, name), "utf8");
const locales = ["vi","zh-CN","zh-TW","ko","es","it","ne","my","fr","en","be"];
function fn(source, name) {
  const start = source.indexOf("function " + name + "(");
  assert.notEqual(start, -1, "missing function " + name);
  const open = source.indexOf("{", start);
  let depth = 0, quote = null, escaped = false;
  for (let i = open; i < source.length; i++) {
    const c = source[i];
    if (quote) { if (escaped) escaped = false; else if (c === "\\") escaped = true; else if (c === quote) quote = null; continue; }
    if (c === '"' || c === "'") { quote = c; continue; }
    if (c === "{") depth++;
    else if (c === "}" && --depth === 0) return source.slice(start, i + 1);
  }
  throw new Error("cannot extract " + name);
}
function assignment(source, marker) {
  const at = source.indexOf(marker);
  assert.notEqual(at, -1, "missing assignment " + marker);
  const start = source.indexOf("=", at) + 1;
  let i = start;
  while (/\\s/.test(source[i] || "")) i++;
  const begin = i, stack = [];
  let quote = null, escaped = false;
  for (; i < source.length; i++) {
    const ch = source[i];
    if (quote) { if (escaped) escaped = false; else if (ch === "\\\\") escaped = true; else if (ch === quote) quote = null; continue; }
    if (ch === '"' || ch === "'") { quote = ch; continue; }
    if (ch === "{" || ch === "[") stack.push(ch === "{" ? "}" : "]");
    else if (ch === "}" || ch === "]") {
      assert.equal(stack.pop(), ch, "unbalanced " + marker);
      if (!stack.length) return JSON.parse(source.slice(begin, i + 1));
    }
  }
  throw new Error("cannot parse assignment " + marker);
}
function declaration(source, marker) {
  const start = source.indexOf(marker);
  assert.notEqual(start, -1, "missing declaration " + marker);
  const open = source.indexOf("{", start);
  let depth = 0, quote = null, escaped = false;
  for (let i = open; i < source.length; i++) {
    const ch = source[i];
    if (quote) { if (escaped) escaped = false; else if (ch === "\\\\") escaped = true; else if (ch === quote) quote = null; continue; }
    if (ch === '"' || ch === "'") { quote = ch; continue; }
    if (ch === "{") depth++;
    else if (ch === "}" && --depth === 0) return source.slice(start, i + 1) + ";";
  }
  throw new Error("cannot extract declaration " + marker);
}
const app = read("app.js");

test("KOT-VERIFY-001 N2 base: 200 question indexes map bijectively to 11 complete translation arrays", () => {
  const window = {};
  const ctx = vm.createContext({ window });
  vm.runInContext(read("data.js"), ctx);
  vm.runInContext(read("question-translations.js"), ctx);
  const qs = window.GRAMMAR_QUIZ_DATA.questions, tr = window.N2_QUESTION_TRANSLATIONS;
  assert.equal(qs.length, 200);
  assert.deepEqual(Object.keys(tr).sort(), locales.slice().sort());
  assert.deepEqual(Array.from(qs, q => q.translationIndex), Array.from({length:200}, (_,i)=>i));
  for (const lang of locales) {
    assert.equal(tr[lang].length, 200, lang);
    assert.ok(tr[lang].every(x => typeof x === "string" && x.trim()), lang + " empty");
    assert.equal(new Set(tr[lang]).size, 200, lang + " duplicate");
  }
});

test("KOT-VERIFY-002 N2 extra: all 240 stable IDs resolve to their own translations", () => {
  const window = {};
  const ctx = vm.createContext({ window });
  vm.runInContext(read("data.js"), ctx);
  const source = read("n2-extra-questions.js");
  vm.runInContext(source, ctx);
  vm.runInContext(read("n2-extra-question-corrections.js"), ctx);
  const qs = window.GRAMMAR_QUIZ_DATA.questions.filter(q => String(q.id || "").startsWith("n2-extra-"));
  assert.equal(qs.length, 240);
  assert.equal(new Set(qs.map(q => q.id)).size, 240);

  const dictionaries = {};
  for (let chapter = 1; chapter <= 8; chapter++) {
    const marker = chapter === 1 ? "const EXTRA_TRANSLATIONS" : "const EXTRA_TRANSLATIONS_" + chapter;
    dictionaries[chapter] = assignment(source, marker);
  }
  const corrected = new Set(["n2-extra-04-094","n2-extra-04-120","n2-extra-07-197"]);
  let mismatches = 0;
  for (let chapter = 1; chapter <= 8; chapter++) {
    const group = qs.filter(q => Number(q.ch) === chapter);
    assert.equal(group.length, 30, "chapter " + chapter);
    group.forEach((q, index) => {
      const expectedId = "n2-extra-" + String(chapter).padStart(2,"0") + "-" +
        String((chapter - 1) * 30 + index + 1).padStart(3,"0");
      assert.equal(q.id, expectedId, "stable ID for chapter " + chapter + " index " + index);
      const expected = dictionaries[chapter][expectedId];
      assert.ok(expected, "missing translation source " + expectedId);
      assert.ok(q.translations && locales.every(lang => typeof q.translations[lang] === "string" && q.translations[lang].trim()), "missing locale for " + q.id);
      if (!corrected.has(q.id)) {
        assert.deepEqual(JSON.parse(JSON.stringify(q.translations)), expected, "translation association for " + q.id);
      }
    });
  }
  assert.equal(corrected.size, 3);
  const canonical = adaptLegacyCollection(qs, { sourceFile: "n2-extra-questions.js" });
  assert.equal(canonical.length, 240);
  assert.deepEqual(validateQuestionCollection(canonical), []);
  for (const record of canonical) {
    assert.equal(record.status, "draft");
    assert.ok(Object.values(record.translations).every(translation => translation.status === "needs_review"));
    const original = qs.find(question => question.id === record.id);
    assert.equal(record.answer.choiceId, record.choices[original.answer].id);
  }
  const first = qs.find(q => q.id === "n2-extra-01-001");
  assert.match(first.prompt, /出発/);
  assert.match(first.translations.fr, /départ/);
  assert.match(source, /let nextId=0/);
  assert.match(source, /String\(\+\+nextId\)/);
  const corrections = window.N2_EXTRA_QUESTION_CORRECTIONS;
  assert.deepEqual(Array.from(corrections).sort(), Array.from(corrected).sort());
});

test("KOT-VERIFY-003 N3: every generated question variant has all 11 prompt translations; manual prompt IDs match French dictionary", () => {
  const window = {};
  const ctx = vm.createContext({ window });
  vm.runInContext(read("n3-manual-data.js"), ctx);
  vm.runInContext(read("n3-manual-prompt-translations-fr.js"), ctx);
  vm.runInContext(read("n3-data.js"), ctx);
  vm.runInContext(read("n3-prompt-translations-i18n.js"), ctx);
  const source = read("n3.js");
  const start = source.indexOf("  const data=window.N3_QUIZ_DATA;");
  const end = source.indexOf("  const $=id=>document.getElementById(id);", start);
  assert.ok(start >= 0 && end > start);
  vm.runInContext("(()=>{" + source.slice(start, end) + "})();", ctx);
  const qs = window.N3_QUIZ_DATA.questions;
  const generated = qs.filter(q => q.source === "new");
  const manual = qs.filter(q => q.source === "manual");
  assert.equal(generated.length, 293);
  assert.equal(manual.length, 107);
  const i18n = window.N3_PROMPT_TRANSLATIONS_I18N;
  const n3Locales = ["fr","en","vi","zh-CN","zh-TW","ko","es","it","ne","my","be"];
  for (const q of generated) {
    assert.deepEqual(Object.keys(q.promptTranslations || {}).sort(), locales.slice().sort(), q.id);
    const match = q.id.match(/^n3-(1|[2-8]|J)-new-(\d+)$/);
    assert.ok(match, q.id);
    const block = match[1], sequence = Number(match[2]) - 1;
    const templateIndex = Math.floor(sequence / 3), variant = sequence % 3;
    for (const lang of n3Locales) {
      assert.ok(q.promptTranslations[lang] && q.promptTranslations[lang].trim(), q.id + " / " + lang);
      let expected = "";
      if (block === "1") {
        const base = i18n.block1[templateIndex];
        const replacements = i18n.replacements[String(templateIndex + 1)] || {};
        expected = base?.[lang] || "";
        Object.keys(replacements).filter(key => !/[23]$/.test(key)).forEach(key => {
          const variantKey = variant === 0 ? key : key + String(variant + 1);
          const values = replacements[variantKey] || replacements[key];
          const value = values?.[n3Locales.indexOf(lang)] ?? values?.[0] ?? "";
          expected = expected.replaceAll("{" + key + "}", value);
        });
      } else {
        const base = i18n.blocks[block]?.[templateIndex];
        expected = base?.[lang] || "";
        const pair = i18n.variantAB?.[lang]?.[variant];
        if (block === "4" && pair) expected = expected.replaceAll("A", pair[0]).replaceAll("B", pair[1]);
      }
      assert.equal(q.promptTranslations[lang], expected, q.id + " / " + lang + " ID-to-template mapping");
    }
  }
  const map = window.N3_MANUAL_PROMPT_TRANSLATIONS_FR;
  assert.deepEqual(Object.keys(map).sort(), Array.from(manual, q => q.id).sort());
  for (const q of manual) {
    assert.equal(q.promptTranslations.fr, map[q.id], q.id);
    for (const lang of locales.filter(x => x !== "fr")) assert.equal(q.promptTranslations[lang], undefined, q.id + " / " + lang);
  }
});

test("KOT-VERIFY-004 vocabulary: all 606 questions have unique IDs and valid choice-answer indexes, but no prompt translations", () => {
  const window = {};
  const ctx = vm.createContext({ window });
  const files = ["vocabulary.js","vocabulary-day2.js","vocabulary-day3.js","vocabulary-day4.js","vocabulary-day5.js","vocabulary-day6.js",
    "vocabulary-week2-day1.js","vocabulary-week2-day2.js","vocabulary-week2-day3.js","vocabulary-week2-day4.js","vocabulary-week2-day5.js","vocabulary-week2-day6.js",
    "vocabulary-week3-day1.js","vocabulary-week3-day2.js","vocabulary-week3-day3.js","vocabulary-week3-day4.js","vocabulary-week3-day5.js","vocabulary-week3-day6.js"];
  for (const file of files) vm.runInContext(read(file), ctx);
  const qs = window.VOCABULARY_QUIZ_DATA.questions;
  assert.equal(qs.length, 606);
  assert.equal(new Set(qs.map(q => q.id)).size, 606);
  for (const q of qs) {
    assert.ok(q.id && q.term && q.prompt, q.id);
    assert.equal(q.choices.length, 4, q.id);
    assert.ok(Number.isInteger(q.answer) && q.answer >= 0 && q.answer < 4, q.id);
    assert.equal(q.promptTranslations, undefined, q.id);
    assert.equal(q.translations, undefined, q.id);
  }
});

test("KOT-VERIFY-005 vocabulary: exhaustive definition resolution finds 604/606 direct definitions and inventories both missing entries in all 11 locales", () => {
  const window = {};
  const ctx = vm.createContext({ window, state: { lang: "fr" } });
  for (const marker of ["const PANDA_VOCAB", "const VOCABULARY_HINT_DEFINITIONS", "const VOCAB_DEFINITION_FALLBACK", "const PANDA_VOCAB_EN_BE"]) {
    vm.runInContext(declaration(app, marker), ctx);
  }
  vm.runInContext('Object.entries(PANDA_VOCAB_EN_BE).forEach(([word,values])=>{if(PANDA_VOCAB[word]){PANDA_VOCAB[word].meaning.en=values[0];PANDA_VOCAB[word].meaning.be=values[1];}});', ctx);
  vm.runInContext(read("vocabulary-definitions.js"), ctx);
  vm.runInContext(read("vocabulary-definitions-i18n.js"), ctx);
  vm.runInContext(fn(app, "localizedVocabularyDefinition"), ctx);

  const files = ["vocabulary.js","vocabulary-day2.js","vocabulary-day3.js","vocabulary-day4.js","vocabulary-day5.js","vocabulary-day6.js",
    "vocabulary-week2-day1.js","vocabulary-week2-day2.js","vocabulary-week2-day3.js","vocabulary-week2-day4.js","vocabulary-week2-day5.js","vocabulary-week2-day6.js",
    "vocabulary-week3-day1.js","vocabulary-week3-day2.js","vocabulary-week3-day3.js","vocabulary-week3-day4.js","vocabulary-week3-day5.js","vocabulary-week3-day6.js"];
  for (const file of files) vm.runInContext(read(file), ctx);
  const qs = window.VOCABULARY_QUIZ_DATA.questions;
  const panda = vm.runInContext("PANDA_VOCAB", ctx);
  const hints = vm.runInContext("VOCABULARY_HINT_DEFINITIONS", ctx);
  const fallback = vm.runInContext("VOCAB_DEFINITION_FALLBACK", ctx);
  const resolver = vm.runInContext("localizedVocabularyDefinition", ctx);
  assert.equal(qs.length, 606);
  const fallbackByLocale = {};
  for (const lang of locales) {
    ctx.state.lang = lang;
    let byTerm = 0, byHint = 0;
    const missing = [];
    for (const q of qs) {
      const aliases = String(q.term || "").split(/[／/｜]/).map(x => x.trim()).filter(Boolean);
      const entry = aliases.map(alias => panda[alias]).find(Boolean) || null;
      const hint = String(q.hint || "");
      const genericHint = /文脈に合う性格・人物の特徴|文脈に合う様子・状態|動作や体の動き|気持ちや態度|人との関係や態度|体調や健康に関する表現/.test(hint);
      const hintEntry = !genericHint ? hints[hint] : null;
      let expected;
      if (entry && entry.meaning && entry.meaning[lang]) { byTerm++; expected = entry.meaning[lang]; }
      else if (hintEntry && hintEntry[lang]) { byHint++; expected = hintEntry[lang]; }
      else { missing.push(q.id); expected = fallback[lang] || fallback.fr; }
      assert.equal(resolver(q), expected, q.id + " / " + lang);
      assert.ok(typeof resolver(q) === "string" && resolver(q).trim(), q.id + " / " + lang + " empty display");
    }
    fallbackByLocale[lang] = { byTerm, byHint, missing: missing.sort() };
  }
  console.log("[KOT-VERIFY] vocabulary definitions by locale", JSON.stringify(fallbackByLocale));
  assert.deepEqual(fallbackByLocale.fr.missing, ["w3d3_001", "w3d4_006"]);
});

test("KOT-VERIFY-006 kanji: all 773 rows are inventoried; Step 2 has no translations or permanent IDs", () => {
  const window = {};
  const ctx = vm.createContext({ window });
  for (const file of ["kanji-study-data.js","kanji-study-data-1-90.js","kanji-study-data-91-190.js","kanji-study-data-191-250.js"]) vm.runInContext(read(file), ctx);
  const rows = window.KANJI_STUDY_DATA;
  assert.equal(rows.length, 773);
  assert.equal(rows.filter(x => Number(x.step) === 1).length, 35);
  const step2 = rows.filter(x => Number(x.step) === 2);
  assert.equal(step2.length, 738);
  assert.equal(step2.filter(x => x.translations && Object.keys(x.translations).length).length, 0);
  assert.equal(step2.filter(x => x.id).length, 0);
  const translatedStep1 = rows.filter(x => Number(x.step) === 1 && x.translations);
  assert.equal(translatedStep1.length, 1);
  assert.deepEqual(Object.keys(translatedStep1[0].translations), ["es"]);
  assert.ok(read("kanji-study.js").includes('__studyId="kanji-row-"+i'));
});

test("KOT-VERIFY-007 inventory: source counts are 109/21/88 and generated prompts omit translations", () => {
  const window = {};
  vm.runInNewContext(read("theme-betsu-data.js"), { window });
  const d = window.THEME_BETSU_DATA;
  assert.equal(d.vocabulary.length, 109);
  assert.equal(d.grammar.length, 21);
  assert.equal(d.kanji.length, 88);
  const builder = fn(read("theme-betsu.js"), "makeQuestions");
  assert.ok(!builder.includes("translations:"));
  assert.ok(!builder.includes("promptTranslations:"));
  assert.ok(fn(read("theme-betsu.js"), "check").includes("q.translations[lang()]"));
});

test("KOT-VERIFY-007 theme-betsu grammar: never substitutes a grammar gloss for a sentence translation", () => {
  const emptyBank={questions:[]};
  const ctx = vm.createContext({window:{ACTIVE_QUIZ_DATA:emptyBank},DATA:emptyBank,state:{lang:"fr"},t:k=>k==="translationUnavailable"?"[translation unavailable]":k});
  const translation = fn(app,"localizedTranslation");
  const explanation = fn(app,"questionExplanation");
  vm.runInContext(fn(app,"canonicalQuestionTranslation"),ctx);
  vm.runInContext(translation,ctx);
  vm.runInContext(explanation,ctx);
  ctx.q = {_sourceSubject:"theme-betsu-grammar",prompt:"友だちに教えてもらって、自転車にのれるようになりました。",meaning:"changement d'état : en arriver à",translation:"changement d'état : en arriver à",translations:{fr:"changement d'état : en arriver à"}};
  assert.equal(vm.runInContext("localizedTranslation(q)",ctx),"[translation unavailable]");
  assert.equal(vm.runInContext("questionExplanation(q)",ctx),"changement d'état : en arriver à");
  ctx.q.promptTranslations={fr:"Grâce à un ami, j'ai appris à faire du vélo."};
  assert.equal(vm.runInContext("localizedTranslation(q)",ctx),"Grâce à un ami, j'ai appris à faire du vélo.");

  const theme = read("theme-betsu.js");
  ctx.SENTENCE_TRANSLATION_UNAVAILABLE={fr:"Traduction de la phrase indisponible dans cette langue.",en:"Sentence translation is unavailable in this language."};
  vm.runInContext(fn(theme,"sentenceTranslationForFeedback"),ctx);
  ctx.themeQuestion = {meaning:"changement d'état : en arriver à",translation:"gloss",translations:{fr:"gloss"}};
  assert.equal(vm.runInContext("sentenceTranslationForFeedback(themeQuestion,'fr')",ctx),"Traduction de la phrase indisponible dans cette langue.");
  ctx.themeQuestion.promptTranslations={fr:"Traduction vérifiée à afficher"};
  assert.equal(vm.runInContext("sentenceTranslationForFeedback(themeQuestion,'fr')",ctx),"Traduction vérifiée à afficher");
  assert.ok(fn(theme,"check").includes('category==="grammar"?sentenceTranslationForFeedback(q,lang())'));
});

test("KOT-VERIFY-008 random-all: session restoration uses its original mixed bank and fails closed for legacy saves", () => {
  const n2 = { questions: [{id:"n2-original-0"}] };
  const mixed = { questions: [{id:"mix-n3-0",_sourceSubject:"n3"}], _randomAll:true };
  const ctx = vm.createContext({window:{GRAMMAR_QUIZ_DATA:n2},DATA:n2});
  ctx.mixedBank = mixed;
  vm.runInNewContext(fn(app, "sessionQuizBank"), ctx);
  const restored = vm.runInContext("sessionQuizBank({subjectId:'random-all',randomAllQuestionBank:mixedBank.questions})", ctx);
  assert.equal(restored.questions[0].id, "mix-n3-0");
  assert.equal(restored._randomAll, true);
  const legacy = vm.runInContext("sessionQuizBank({subjectId:'random-all',order:[0],answers:{0:0}})", ctx);
  assert.deepEqual(Array.from(legacy.questions), []);
  assert.equal(legacy._randomAll, true);
  const start = fn(app, "startSession");
  assert.ok(start.includes("randomAllQuestionBank:isRandomAll?bank.questions.slice():null"));
  for (const name of ["resumeSession","viewSessionResults"]) {
    const body=fn(app,name);
    assert.ok(body.includes('session.subjectId==="random-all"&&!restoredBank.questions.length'), name+" must fail closed");
  }
  for (const name of ["resumeSession","viewSessionResults","initializeQuestionHistory"]) assert.ok(fn(app,name).includes("sessionQuizBank(session)"), name);
  const snapshot=fn(app,"sessionSnapshot");
  assert.ok(snapshot.includes('session.subjectId==="random-all"&&(!Array.isArray(session.randomAllQuestionBank)'));
});

test("KOT-VERIFY-009 generic feedback resolves N3 promptTranslations for random-all and legacy n3-grammar", () => {
  const n2 = {questions:[]};
  const ctx = vm.createContext({window:{N2_QUESTION_TRANSLATIONS:{fr:["Traduction N2 index 0"]},ACTIVE_QUIZ_DATA:n2},DATA:n2,
    state:{lang:"fr"},t:k=>k==="translationUnavailable"?"[translation unavailable]":k,isVocabularyQuestion:()=>false,localizedVocabularyDefinition:()=>""
  });
  vm.runInContext(fn(app,"canonicalQuestionTranslation"),ctx);
  vm.runInContext(fn(app,"localizedTranslation"),ctx);
  ctx.q = {_sourceSubject:"n3",promptTranslations:{fr:"Traduction N3 correcte"}};
  assert.equal(vm.runInContext("localizedTranslation(q)",ctx),"Traduction N3 correcte");
  ctx.q = {_sourceSubject:"theme-betsu-grammar",prompt:"日本語の文"};
  assert.equal(vm.runInContext("localizedTranslation(q)",ctx),"[translation unavailable]");
  assert.ok(fn(app,"showAnswer").includes("localizedTranslation(question)"));
  assert.ok(fn(app,"showAnswer").includes("localizedVocabularyDefinition(question)"));
  const legacy = {_sourceSubject:"n3-grammar",promptTranslations:{fr:"Traduction N3 legacy correcte"}};
  const legacyCtx = vm.createContext({window:{N2_QUESTION_TRANSLATIONS:{fr:["Traduction N2 index 0"]},ACTIVE_QUIZ_DATA:{questions:[legacy]}},DATA:n2,
    state:{lang:"fr"},q:legacy,t:k=>k==="translationUnavailable"?"[translation unavailable]":k,isVocabularyQuestion:()=>false,localizedVocabularyDefinition:()=>""
  });
  vm.runInContext(fn(app,"canonicalQuestionTranslation"),legacyCtx);
  vm.runInContext(fn(app,"localizedTranslation"),legacyCtx);
  assert.equal(vm.runInContext("localizedTranslation(q)",legacyCtx),"Traduction N3 legacy correcte");
});

test("KOT-VERIFY-010 Boss kanji: missing localized examples fail closed instead of showing Japanese", () => {
  const n2 = {questions:[]};
  const ctx = vm.createContext({window:{N2_QUESTION_TRANSLATIONS:{fr:[]},ACTIVE_QUIZ_DATA:n2},DATA:n2,state:{lang:"fr"},
    t:k=>k==="translationUnavailable"?"[translation unavailable]":k,isVocabularyQuestion:()=>false,localizedVocabularyDefinition:()=>""});
  vm.runInNewContext(fn(app,"canonicalQuestionTranslation"),ctx);
  vm.runInNewContext(fn(app,"localizedTranslation"),ctx);
  ctx.q = {_sourceSubject:"kanji",meaning:"飛行機が下降する。",example:"飛行機が下降する。"};
  assert.equal(vm.runInContext("localizedTranslation(q)",ctx),"[translation unavailable]");
  vm.runInNewContext(fn(app,"questionExplanation"),ctx);
  assert.equal(vm.runInContext("questionExplanation(q)",ctx),"[translation unavailable]");
  const mixedQuiz = read("random-all-quiz.js");
  const collectQuestions = fn(mixedQuiz,"collectQuestions");
  assert.ok(!collectQuestions.includes("meaning:row.example"));
  assert.ok(collectQuestions.includes("example:row.example"));
});

test("KOT-VERIFY-011 Smart Review and random-all session reconstruction use explicit question-bank snapshots", () => {
  assert.ok(fn(app,"createSmartReviewBank").includes("sessionQuizBank(session)"));
  assert.ok(fn(app,"sessionQuizBank").includes('session.subjectId==="random-all"'));
  assert.ok(fn(app,"sessionQuizBank").includes("session.randomAllQuestionBank"));
  assert.ok(fn(app,"startSession").includes("smartQuestionBank:isSmartReview?bank.questions:null"));
});
