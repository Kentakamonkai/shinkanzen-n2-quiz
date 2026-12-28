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
test("テーマ別 opens directly in the active course without an in-module level selector",()=>{
 const source=fs.readFileSync(path.join(root,"theme-betsu.js"),"utf8");
 assert.match(source,/function open\(\)\{courseLevel=window\.KIMATSU_ACTIVE_COURSE==="2"\?"chuukyu2":"chuukyu1";if\(courseLevel==="chuukyu2"&&!TB2\)/);
 assert.doesNotMatch(source,/vocabPendingLabel|courseLevel==="chuukyu2"&&id==="vocab"|category==="vocab"\)return \[\]|session\.themeCategory==="vocab"/);
 assert.match(source,/function makeChuukyu2Questions\(\)/);
 assert.match(source,/if\(!TB2\)return \[\]/);
 assert.match(source,/function choose\(id\)\{category=id/);
 assert.match(source,/function resumeSavedThemeSession\(session\)/);
 assert.match(source,/requestedCourseLevel==="chuukyu2"&&!TB2/);
 assert.match(source,/if\(category==="vocab"\)/);
 assert.doesNotMatch(source,/data-theme-level|function chooseLevel\(|function renderLevelSelection\(/);
 assert.match(source,/function makeChuukyu2Questions\(/);
 assert.match(source,/courseLevel==="chuukyu2"/);
});
test("テーマ別 bridge persists sessions under the course passed by the runtime",()=>{
 const source=fs.readFileSync(path.join(root,"app.js"),"utf8");
 assert.match(source,/const requestedLevel=String\(payload\.courseLevel\|\|""\)/);
 assert.match(source,/requestedLevel==="chuukyu2"\?"2":requestedLevel==="chuukyu1"\?"1":activeCourseId\(\)/);
 assert.match(source,/themeCourseLevel:courseId==="2"\?"chuukyu2":"chuukyu1"/);
 assert.match(source,/themeChapters:Array\.isArray\(payload\.chapters\)\?payload\.chapters\.slice\(\):\[\]/);
 const themeSource=fs.readFileSync(path.join(root,"theme-betsu.js"),"utf8");
 assert.match(themeSource,/window\.ThemeBetsu=\{resume:resumeSavedThemeSession\}/);
 assert.match(source,/window\.ThemeBetsu\?\.resume\?\.\(session\)/);
 assert.match(source,/index:payload\.completed\?Math\.max\(0,Math\.min\(payload\.questions\.length-1,Object\.keys\(payload\.answers\|\|\{\}\)\.length-1\)\):Math\.min\(payload\.questions\.length-1,Object\.keys\(payload\.answers\|\|\{\}\)\.length\)/);
 assert.match(source,/sync\.recordAnswer\(q,selected,\{sessionId:session\.sessionId,subjectId:session\.subjectId,courseId:session\.courseId\}\)/);
 assert.match(source,/sync\.recordSession\(\{sessionId:session\.sessionId,subjectId:session\.subjectId,courseId:session\.courseId\}/);
});
test("中級2 kanji-writing prompts use natural complete sentences and exact inflected answer keys",()=>{
 const context={window:{}};
 vm.runInNewContext(fs.readFileSync(path.join(root,"theme-betsu-chuukyu2-data.js"),"utf8"),context);
 const d=context.window.THEME_BETSU_CHUUKYU2_DATA;
 const rows=d.kanji_questions.flatMap(group=>group.questions).filter(q=>q.type==="kanji_writing");
 assert.equal(rows.length,60);
 for(const q of rows){
  assert.ok(q.sentence.includes(q.expected_answer),q.id+" must contain its exact answer form");
  assert.equal(q.sentence_masked,q.sentence,q.id+" must keep the reviewed source sentence");
  const prompt=q.sentence.replace(q.expected_answer,"（"+q.target+"）");
  assert.notEqual(prompt,q.sentence,q.id+" must produce a kana replacement prompt");
  assert.ok(prompt.includes("（"+q.target+"）"),q.id+" must expose the intended reading");
  assert.ok(!q.expected_answer.includes("～"),q.id+" must not include a grammar placeholder");
 }
});
test("中級2 translation metadata matches supported site locales without false-ready states",()=>{
 const context={window:{}};
 vm.runInNewContext(fs.readFileSync(path.join(root,"theme-betsu-chuukyu2-data.js"),"utf8"),context);
 const d=context.window.THEME_BETSU_CHUUKYU2_DATA;
 const targetLocales=["fr","en","vi","zh-CN","zh-TW","ko","es","it","ne","my","be"];
 const expected=["ja",...targetLocales].sort();
 assert.equal(d.integration_constraints.expected_translation_languages,11);
 assert.deepEqual(Object.keys(d.integration_constraints.translations_by_locale).sort(),expected);
 assert.deepEqual(Array.from(d.integration_constraints.target_translation_locales),targetLocales);
 for(const q of [...d.questions,...d.vocabulary_questions]){
  assert.deepEqual(Object.keys(q.translations_by_locale).sort(),expected);
  assert.equal(q.translations_by_locale.ja,"ready");
  if(q.grammar_point) assert.equal(q.translations_by_locale.fr,"ready");
  else assert.equal(q.translations_by_locale.fr,q.chapter==="第8課"?"pending":"ready");
  for(const locale of targetLocales.slice(1)) assert.equal(q.translations_by_locale[locale],"pending",q.id+" "+locale);
  assert.equal(q.translation_status,"pending");
 }
 for(const q of d.kanji_questions.flatMap(group=>group.questions)){
  assert.deepEqual(Object.keys(q.translations_by_locale),["ja"]);
  assert.equal(q.translations_by_locale.ja,"ready");
  assert.equal(q.translation_status,"not_required_japanese_only");
 }
});
