"use strict";
const test=require("node:test");
const assert=require("node:assert/strict");
const {subjectId,summarize,filterByPeriod}=require("../scripts/progress-dashboard-utils.js");
const row=(subjectId,answered,score,createdAt="2026-12-16T00:00:00.000Z")=>({session:{subjectId,createdAt},result:{answered,score}});
test("maps the five subjects without misclassifying mixed sessions",()=>{
 assert.equal(subjectId({subjectId:"grammar-n2"}),"grammar-n2");
 assert.equal(subjectId({subjectId:"n2-grammar"}),"grammar-n2");
 assert.equal(subjectId({subjectId:"n3-grammar"}),"n3-grammar");
 assert.equal(subjectId({subjectId:"theme-betsu-vocab"}),"theme-betsu");
 assert.equal(subjectId({subjectId:"vocabulary"}),"vocabulary");
 assert.equal(subjectId({subjectId:"kanji"}),"kanji");
 assert.equal(subjectId({subjectId:"boss-mix"}),null);
});
test("aggregates answered questions and accuracy from recorded results",()=>{
 const s=summarize([row("grammar-n2",10,8),row("kanji",5,3)]);
 assert.equal(s.answered,15);assert.equal(s.correct,11);assert.equal(s.wrong,4);assert.equal(s.accuracy,73);
 assert.equal(s.bySubject["grammar-n2"].accuracy,80);assert.equal(s.bySubject.kanji.accuracy,60);
});
test("does not invent an accuracy value for subjects without data",()=>{
 const s=summarize([row("grammar-n2",4,2)]);
 assert.equal(s.bySubject.vocabulary.accuracy,null);
});
test("filters sessions by the requested rolling calendar window",()=>{
 const rows=[row("grammar-n2",10,8,"2026-12-16T12:00:00.000Z"),row("kanji",10,8,"2026-11-01T12:00:00.000Z")];
 assert.equal(filterByPeriod(rows,"7",new Date("2026-12-16T12:00:00.000Z")).length,1);
 assert.equal(filterByPeriod(rows,"all",new Date("2026-12-16T12:00:00.000Z")).length,2);
});

test("filters the exact rolling 24-hour window and excludes future sessions",()=>{
 const now=new Date("2026-12-16T12:00:00.000Z");
 const rows=[
  row("grammar-n2",1,1,"2026-12-15T13:00:00.000Z"),
  row("kanji",1,1,"2026-12-15T11:00:00.000Z"),
  row("vocabulary",1,1,"2026-12-16T13:00:00.000Z")
 ];
 const filtered=filterByPeriod(rows,"24h",now);
 assert.equal(filtered.length,1);
 assert.equal(filtered[0].session.subjectId,"grammar-n2");
});

test("calculates the all-time best and current consecutive-correct streaks",()=>{
 const {calculateStreaks}=require("../scripts/progress-dashboard-utils.js");
 assert.deepEqual(calculateStreaks([
  {timestamp:1,correct:true},{timestamp:2,correct:true},{timestamp:3,correct:false},
  {timestamp:4,correct:true},{timestamp:5,correct:true},{timestamp:6,correct:true}
 ]),{current:3,best:3});
});
test("resets the current streak after the latest wrong answer without losing the record",()=>{
 const {calculateStreaks}=require("../scripts/progress-dashboard-utils.js");
 assert.deepEqual(calculateStreaks([
  {timestamp:1,correct:true},{timestamp:2,correct:true},{timestamp:3,correct:true},
  {timestamp:4,correct:false}
 ]),{current:0,best:3});
});
test("returns zero streaks when no answer events exist",()=>{
 const {calculateStreaks}=require("../scripts/progress-dashboard-utils.js");
 assert.deepEqual(calculateStreaks([]),{current:0,best:0});
});


test("keeps the five-axis radar area visible when some subjects have no activity",()=>{
 const {radarValues}=require("../scripts/progress-dashboard-utils.js");
 const s=summarize([row("grammar-n2",10,8),row("kanji",5,3)]);
 assert.deepEqual(radarValues(s),[0.8,0,0,0,0.6]);
 assert.equal(s.bySubject.vocabulary.accuracy,null);
});
