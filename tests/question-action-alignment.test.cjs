"use strict";
const test=require("node:test");
const assert=require("node:assert/strict");
const fs=require("node:fs");
const path=require("node:path");
const root=path.join(__dirname,"..");
const html=fs.readFileSync(path.join(root,"index.html"),"utf8");
const css=fs.readFileSync(path.join(root,"styles.css"),"utf8");

test("N3 and theme question actions stay grouped beside their metadata",()=>{
 for(const selector of [".n3-question-meta .question-meta-actions",".theme-question-meta .question-meta-actions"]){
  assert.ok(css.includes(selector),selector+" has explicit alignment rules");
 }
 assert.match(css,/\.n3-question-meta,\.theme-question-meta\{[\s\S]*?display:flex!important/);
 assert.match(css,/\.n3-question-meta \.question-meta-actions,[\s\S]*?margin-left:auto!important/);
});

test("N3, theme and kanji question actions render one centered icon with accessible labels",()=>{
 for(const id of ["n3-report-question-btn","theme-report-question-btn","kanji-report-question-btn"]){
  const index=html.indexOf('id="'+id+'"');
  assert.notEqual(index,-1,id+" exists");
  const button=html.slice(index,html.indexOf("</button>",index)+9);
  assert.ok(button.includes('aria-label="Signaler un problème"'),id+" has an accessible name");
  assert.ok(button.includes('class="question-action-sr-label"'),id+" keeps its label screen-reader-only");
  assert.ok(!button.includes("⚑ Signaler"),id+" does not duplicate visible text and flag");
 }
 for(const subject of ["n3","theme-betsu","kanji"]){
  assert.ok(html.includes('data-question-list-add="'+subject+'"><span class="question-action-sr-label">Ajouter à une liste</span>'));
 }
 assert.ok(css.includes('.question-meta-actions .question-list-add-btn::before{content:"＋"!important}'));
 assert.ok(css.includes('.question-meta-actions .question-report-btn::before{content:"⚑"!important}'));
 assert.ok(css.includes(".question-action-sr-label"));
});

test("question action buttons keep a fixed icon hit area instead of expanding to full-width text buttons",()=>{
 assert.match(css,/\.question-meta-actions \.question-list-add-btn,[\s\S]*?flex:0 0 36px!important/);
 assert.match(css,/\.question-meta-actions \.question-report-btn\{[\s\S]*?width:36px!important/);
});
