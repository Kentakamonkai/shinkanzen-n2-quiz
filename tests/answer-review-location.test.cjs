"use strict";
const assert=require("node:assert/strict");
const fs=require("node:fs");
const path=require("node:path");
const {test}=require("node:test");
const read=name=>fs.readFileSync(path.join(__dirname,"..",name),"utf8");
test("main answer feedback provides a localized textbook review location",()=>{
 const app=read("app.js");
 assert.match(app,/function getQuestionReviewLocation\(question\)/);
 for(const key of ["文法N2","文法N3","語彙","漢字","テーマ別"])assert.ok(app.includes(key));
 for(const locale of ["fr","en","vi","zh-CN","zh-TW","ko","es","it","ne","my","be"])assert.ok(app.includes('"'+locale+'":{"where":'));
 assert.match(app,/feedback-review-location/);
});
test("N3 and theme answer blocks include the chapter reference",()=>{
 const n3=read("n3.js"),theme=read("theme-betsu.js"),kanji=read("kanji-study.js");
 assert.match(n3,/questionReviewLocation\(q\)/);
 assert.match(n3,/appendFeedbackSection\(parent,REVIEW_LOCATION_LABEL\[locale\]/);
 assert.match(theme,/reviewParts\.push\(L\(\)\.chapter\s*\+/);
 assert.match(theme,/feedback-review-location/);
 assert.match(kanji,/漢字 · ステップ/);
 assert.match(kanji,/REVIEW_LOCATION_LABEL\[localStorage\.getItem/);
});
test("answer encouragements no longer refer to an absent panda",()=>{
 const app=read("app.js");
 assert.ok(!app.includes("Le panda est fier de toi !"));
 assert.ok(!app.includes("Le panda est avec toi !"));
 for(const phrase of ["熊猫开始庆祝啦！","熊貓開始慶祝囉！","판다가 축하하고 있어요!","¡El panda lo celebra!","Il panda festeggia!","पाण्डा खुसीले नाच्दैछ!","ပန်ဒါလေး ဝမ်းသာနေပြီ။"])assert.ok(!app.includes(phrase));
});
