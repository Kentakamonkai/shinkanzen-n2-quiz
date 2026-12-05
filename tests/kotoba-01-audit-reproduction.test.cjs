"use strict";
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const { test } = require("node:test");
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

test("KOT-VERIFY-002 N2 extra: runtime IDs are shifted by one, causing cross-question translations and missing final entries", () => {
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
  const corrected = new Set(["n2-extra-04-095","n2-extra-04-121","n2-extra-07-198"]);
  const mismatches = [], missing = [];
  for (let chapter = 1; chapter <= 8; chapter++) {
    const group = qs.filter(q => Number(q.ch) === chapter);
    assert.equal(group.length, 30, "chapter " + chapter);
    group.forEach((q, index) => {
      const expectedId = "n2-extra-" + String(chapter).padStart(2,"0") + "-" +
        String((chapter - 1) * 30 + index + 1).padStart(3,"0");
      assert.ok(dictionaries[chapter][expectedId], "missing expected dictionary key " + expectedId);
      if (corrected.has(q.id)) return;
      const expected = dictionaries[chapter][expectedId];
      if (!q.translations || locales.some(lang => !(q.translations[lang] || "").trim())) missing.push(q.id);
      if (JSON.stringify(q.translations) !== JSON.stringify(expected)) mismatches.push(q.id);
    });
  }
  assert.equal(mismatches.length, 237, "unexpected number of runtime question/translation mismatches");
  assert.deepEqual(missing.sort(), [
    "n2-extra-01-031","n2-extra-02-061","n2-extra-03-091",
    "n2-extra-05-151","n2-extra-06-181","n2-extra-07-211","n2-extra-08-241"
  ]);
  const first = qs.find(q => q.id === "n2-extra-01-002");
  assert.match(first.prompt, /出発/);
  assert.match(first.translations.fr, /entrer/);
  assert.match(source, /let nextId=1/);
  assert.match(source, /String\(\+\+nextId\)/);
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
  for (const q of generated) {
    assert.deepEqual(Object.keys(q.promptTranslations || {}).sort(), locales.slice().sort(), q.id);
    for (const lang of locales) assert.ok(q.promptTranslations[lang] && q.promptTranslations[lang].trim(), q.id + " / " + lang);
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

test("KOT-VERIFY-005 vocabulary: the known missing definition is w3d3_001, and the resolver skips its generic hint", () => {
  const window = {};
  const ctx = vm.createContext({ window });
  const files = ["vocabulary.js","vocabulary-day2.js","vocabulary-day3.js","vocabulary-day4.js","vocabulary-day5.js","vocabulary-day6.js",
    "vocabulary-week2-day1.js","vocabulary-week2-day2.js","vocabulary-week2-day3.js","vocabulary-week2-day4.js","vocabulary-week2-day5.js","vocabulary-week2-day6.js",
    "vocabulary-week3-day1.js","vocabulary-week3-day2.js","vocabulary-week3-day3.js","vocabulary-week3-day4.js","vocabulary-week3-day5.js","vocabulary-week3-day6.js"];
  for (const file of files) vm.runInContext(read(file), ctx);
  const q = window.VOCABULARY_QUIZ_DATA.questions.find(x => x.id === "w3d3_001");
  assert.ok(q);
  assert.equal(q.term, "相手をにらむ");
  assert.equal(q.hint, "動作や体の動きを表す表現を選ぶ。");
  assert.ok(app.includes("動作や体の動きを表す表現"));
  assert.ok(app.includes("return VOCAB_DEFINITION_FALLBACK[state.lang]||VOCAB_DEFINITION_FALLBACK.fr"));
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
  assert.ok(read("kanji-study.js").includes('__studyId="kanji-row-"+i'));
});

test("KOT-VERIFY-007 theme-betsu: source counts are 109/21/88 and generated prompts omit translations", () => {
  const window = {};
  vm.runInNewContext(read("theme-betsu-data.js"), { window });
  const d = window.THEME_BETSU_DATA;
  assert.equal(d.vocabulary.length, 109);
  assert.equal(d.grammar.length, 21);
  assert.equal(d.kanji.length, 88);
  const builder = fn(read("theme-betsu.js"), "makeQuestions");
  assert.ok(!builder.includes("translations:"));
  assert.ok(!builder.includes("promptTranslations:"));
});

test("KOT-VERIFY-008 random-all: session reconstruction returns N2 bank instead of mixed bank", () => {
  const n2 = { questions: [{id:"n2-original-0"}] };
  const mixed = { questions: [{id:"mix-n3-0"}], _randomAll:true };
  const ctx = vm.createContext({window:{GRAMMAR_QUIZ_DATA:n2},DATA:n2});
  vm.runInNewContext(fn(app, "sessionQuizBank"), ctx);
  const got = vm.runInContext("sessionQuizBank({subjectId:'random-all',order:[0],answers:{0:0}})", ctx);
  assert.equal(got.questions[0].id, "n2-original-0");
  assert.notEqual(got.questions[0].id, mixed.questions[0].id);
  const start = fn(app, "startSession");
  assert.ok(start.includes('subjectId:isRandomAll?"random-all"'));
  assert.ok(!start.includes("randomAllQuestionBank"));
});

test("KOT-VERIFY-009 generic feedback: N3 promptTranslations are ignored for random-all and legacy n3-grammar", () => {
  const n2 = {questions:[]};
  const ctx = vm.createContext({window:{N2_QUESTION_TRANSLATIONS:{fr:["Traduction N2 index 0"]},ACTIVE_QUIZ_DATA:n2},DATA:n2,
    state:{lang:"fr"},t:k=>k==="translationUnavailable"?"[translation unavailable]":k,isVocabularyQuestion:()=>false,localizedVocabularyDefinition:()=>""
  });
  vm.runInContext(fn(app,"localizedTranslation"),ctx);
  ctx.q = {_sourceSubject:"n3",promptTranslations:{fr:"Traduction N3 correcte"}};
  assert.equal(vm.runInContext("localizedTranslation(q)",ctx),"[translation unavailable]");
  const legacy = {_sourceSubject:"n3-grammar",promptTranslations:{fr:"Traduction N3 correcte"}};
  const legacyCtx = vm.createContext({window:{N2_QUESTION_TRANSLATIONS:{fr:["Traduction N2 index 0"]},ACTIVE_QUIZ_DATA:{questions:[legacy]}},DATA:n2,
    state:{lang:"fr"},q:legacy,t:k=>k==="translationUnavailable"?"[translation unavailable]":k,isVocabularyQuestion:()=>false,localizedVocabularyDefinition:()=>""
  });
  vm.runInContext(fn(app,"localizedTranslation"),legacyCtx);
  assert.equal(vm.runInContext("localizedTranslation(q)",legacyCtx),"Traduction N2 index 0");
});

test("KOT-VERIFY-010 Boss kanji: Japanese example is returned as French translation fallback", () => {
  const n2 = {questions:[]};
  const ctx = vm.createContext({window:{N2_QUESTION_TRANSLATIONS:{fr:[]},ACTIVE_QUIZ_DATA:n2},DATA:n2,state:{lang:"fr"},
    t:k=>k==="translationUnavailable"?"[translation unavailable]":k,isVocabularyQuestion:()=>false,localizedVocabularyDefinition:()=>""});
  vm.runInNewContext(fn(app,"localizedTranslation"),ctx);
  ctx.q = {_sourceSubject:"kanji",meaning:"飛行機が下降する。",example:"飛行機が下降する。"};
  assert.equal(vm.runInContext("localizedTranslation(q)",ctx),"飛行機が下降する。");
  assert.ok(fn(app,"startSelectedMode").includes("meaning:row.example"));
});

test("KOT-VERIFY-011 Smart Review consumes the same faulty random-all reconstruction path", () => {
  assert.ok(fn(app,"createSmartReviewBank").includes("sessionQuizBank(session)"));
  assert.ok(!fn(app,"sessionQuizBank").includes('subjectId==="random-all"'));
});
