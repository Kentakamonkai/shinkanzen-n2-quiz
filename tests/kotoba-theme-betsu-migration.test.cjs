"use strict";
const assert=require("node:assert/strict"),fs=require("node:fs"),path=require("node:path");
const {test}=require("node:test");
const {EXPECTED,buildThemeBetsuCanonical,serialize}=require("../scripts/build-theme-betsu-canonical.cjs");
const {validateQuestionCollection}=require("../scripts/kotoba-question-validator.cjs");
const root=path.resolve(__dirname,"..");
test("theme-betsu canonical migration preserves all generated questions",()=>{const r=buildThemeBetsuCanonical();assert.equal(r.length,EXPECTED.total);assert.equal(r.filter(x=>x.themeCategory==="vocabulary").length,179);assert.equal(r.filter(x=>x.themeCategory==="grammar").length,73);assert.equal(r.filter(x=>x.themeCategory==="kanji").length,129);assert.equal(new Set(r.map(x=>x.id)).size,r.length);assert.deepEqual(validateQuestionCollection(r),[]);});
test("vocabulary questions preserve Japanese gap prompts, unique choices and French meanings as needs_review",()=>{const r=buildThemeBetsuCanonical().filter(x=>x.themeCategory==="vocabulary");assert.equal(r.length,179);assert.ok(r.every(x=>x.kind==="choice"&&x.source.prompt.includes("（　）")));assert.ok(r.every(x=>x.translations.fr?.status==="needs_review"));assert.ok(r.every(x=>x.choices.length===4&&new Set(x.choices.map(c=>c.text)).size===4));assert.ok(r.some(x=>x.term==="それほど～ない"));});
test("grammar questions preserve all 73 usable Japanese examples and French glosses as needs_review",()=>{const r=buildThemeBetsuCanonical().filter(x=>x.themeCategory==="grammar");assert.equal(r.length,73);assert.ok(r.every(x=>x.kind==="choice"&&x.source.explanation&&x.grammarName&&x.form));assert.ok(r.every(x=>x.translations.fr?.status==="needs_review"));assert.ok(r.every(x=>x.choices.some(c=>c.id===x.answer.choiceId)));});
test("kanji questions preserve word, reading and A/B group without invented translations",()=>{const r=buildThemeBetsuCanonical().filter(x=>x.themeCategory==="kanji");assert.equal(r.length,129);assert.ok(r.every(x=>x.kind==="text"&&x.word&&x.reading&&["A","B"].includes(x.group)));assert.ok(r.every(x=>Object.keys(x.translations).length===0));});
test("generated canonical artifact is reproducible",()=>{const r=buildThemeBetsuCanonical();assert.equal(fs.readFileSync(path.join(root,"data","kotoba-theme-betsu.v1.json"),"utf8"),serialize(r));});

test("theme-betsu French definitions remain distinct from sentence translations",()=>{
  const records=buildThemeBetsuCanonical();
  const localized=records.filter(x=>x.themeCategory==="vocabulary"||x.themeCategory==="grammar");
  assert.equal(localized.length,252);
  for(const record of localized){
    assert.deepEqual(Object.keys(record.translations).sort(),["be","en","es","fr","it","ko","my","ne","vi","zh-CN","zh-TW"].sort(),record.id);
    assert.equal(record.translations.fr.status,"needs_review",record.id);
    assert.ok(record.translations.fr.definition,record.id);
    assert.equal(record.translations.fr.prompt,undefined,record.id);
    assert.equal(record.translations.fr.explanation,undefined,record.id);
  }
  for(const record of records.filter(x=>x.themeCategory==="kanji")){
    assert.deepEqual(Object.keys(record.translations),[],record.id);
  }
});
