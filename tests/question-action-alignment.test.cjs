"use strict";
const test=require("node:test");
const assert=require("node:assert/strict");
const fs=require("node:fs");
const path=require("node:path");
const root=path.join(__dirname,"..");
const html=fs.readFileSync(path.join(root,"index.html"),"utf8");
const css=fs.readFileSync(path.join(root,"styles.css"),"utf8");

test("N3 and theme question reporting controls stay grouped beside question metadata",()=>{
 for(const selector of [".n3-question-meta .question-meta-actions",".theme-question-meta .question-meta-actions"]){
  assert.ok(css.includes(selector),selector+" has explicit alignment rules");
 }
 assert.match(css,/\.n3-question-meta,\.theme-question-meta\{[\s\S]*?display:flex!important/);
 assert.match(css,/\.n3-question-meta \.question-meta-actions,[\s\S]*?margin-left:auto!important/);
});

test("question reporting remains accessible and saving controls are absent from all quizzes",()=>{
 for(const id of ["n3-report-question-btn","theme-report-question-btn","kanji-report-question-btn"]){
  const index=html.indexOf('id="'+id+'"');
  assert.notEqual(index,-1,id+" exists");
  const button=html.slice(index,html.indexOf("</button>",index)+9);
  assert.ok(button.includes('aria-label="Signaler un problème"'),id+" has an accessible name");
  assert.ok(button.includes('class="question-action-sr-label"'),id+" keeps its label screen-reader-only");
 }
 assert.doesNotMatch(html,/question-list-add-btn|data-question-list-add|Ajouter à une liste|Ajouter aux favoris/);
 assert.doesNotMatch(css,/question-list-add-btn|screen-question-lists|question-list-entry/);
 assert.ok(css.includes(".question-meta-actions .question-report-btn"));
});

test("question report buttons keep a compact icon hit area",()=>{
 assert.match(css,/\.question-meta-actions \.question-report-btn\{[^}]*width:36px/);
 assert.match(css,/\.question-meta-actions \.question-report-btn\{[^}]*min-height:36px/);
});
