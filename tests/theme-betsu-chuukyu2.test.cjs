"use strict";
const test=require("node:test");
const assert=require("node:assert/strict");
const fs=require("node:fs");
const path=require("node:path");
const vm=require("node:vm");
const root=path.resolve(__dirname,"..");
test("中級2 テーマ別 data bank contains all six lessons and all question categories",()=>{
 const context={window:{}};
 vm.runInNewContext(fs.readFileSync(path.join(root,"theme-betsu-chuukyu2-data.js"),"utf8"),context);
 const d=context.window.THEME_BETSU_CHUUKYU2_DATA;
 assert.ok(d);
 assert.equal(d.target_level,"中級2");
 assert.equal(d.vocabulary_questions.length,236);
 assert.equal(d.questions.length,338);
 assert.equal(d.kanji_questions.length,6);
 assert.equal(d.kanji_questions.reduce((n,c)=>n+c.questions.length,0),188);
 assert.equal(Array.from(d.kanji_questions,c=>c.chapter).join("|"),"第8課|第9課|第10課|第11課|第12課|第13課");
 for(const q of [...d.vocabulary_questions,...d.questions]){
  assert.ok(q.id);
  assert.equal(Object.keys(q.options).length,4);
  assert.ok(q.options[q.correct_answer]);
 }
 const kanji=d.kanji_questions.flatMap(c=>c.questions);
 assert.equal(kanji.filter(q=>q.type==="kanji_reading").length,128);
 assert.equal(kanji.filter(q=>q.type==="kanji_writing").length,60);
 assert.equal(new Set([...d.vocabulary_questions,...d.questions,...kanji].map(q=>q.id)).size,762);
});
test("theme-betsu runtime exposes separate level selection and 中級2 bank mapping",()=>{
 const source=fs.readFileSync(path.join(root,"theme-betsu.js"),"utf8");
 assert.match(source,/data-theme-level/);
 assert.match(source,/function chooseLevel\(/);
 assert.match(source,/function makeChuukyu2Questions\(/);
 assert.match(source,/courseLevel==="chuukyu2"/);
});
