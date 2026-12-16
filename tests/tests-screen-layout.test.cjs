"use strict";
const test=require("node:test");
const assert=require("node:assert/strict");
const fs=require("node:fs");
const path=require("node:path");
const root=path.join(__dirname,"..");
const html=fs.readFileSync(path.join(root,"index.html"),"utf8");
const css=fs.readFileSync(path.join(root,"styles.css"),"utf8");
const enhancementCss=fs.readFileSync(path.join(root,"tests-page-enhancements.css"),"utf8");
const start=html.indexOf('<section id="screen-tests"');
const end=html.indexOf('<section id="screen-courses"',start);
const screen=start>=0&&end>start?html.slice(start,end):"";
function buttonMarkup(id){
 const buttonStart=screen.indexOf('<button id="'+id+'"');
 if(buttonStart<0)return "";
 const buttonEnd=screen.indexOf("</button>",buttonStart);
 return buttonEnd<0?"":screen.slice(buttonStart,buttonEnd+"</button>".length);
}
test("Tests page contains translated navigation, heading, prompt and five subjects",()=>{
 assert.ok(screen.includes('<h1 data-home-revision="testsTitle">Tests</h1>'));
 assert.ok(screen.includes('id="tests-back"'));
 assert.ok(screen.includes('data-home-revision="back"'));
 assert.ok(screen.includes('data-home-revision="chooseSubject"'));
 const ids=["dashboard-n3-open","dashboard-start","dashboard-vocabulary","dashboard-kanji","dashboard-theme-betsu"];
 const positions=ids.map(id=>screen.indexOf('id="'+id+'"'));
 assert.ok(positions.every((position,index)=>position>=0&&(index===0||position>positions[index-1])));
});
test("Each subject card has a typographic title, distinct Japanese mark and progress meter",()=>{
 const cards=[["dashboard-n3-open","学","n3"],["dashboard-start","文","n2"],["dashboard-vocabulary","語","vocab"],["dashboard-kanji","漢","kanji"],["dashboard-theme-betsu","複","theme"]];
 for(const [id,symbol,bucket] of cards){
  const button=buttonMarkup(id);
  assert.match(button,/<strong class="tests-card-title">[\s\S]*?<\/strong>/);
  assert.ok(button.includes('tests-card-art--'+bucket));
  assert.ok(button.includes('>'+symbol+'</span>'));
  assert.ok(button.includes('data-tests-progress-value="'+bucket+'"'));
  assert.ok(button.includes('data-tests-progress-fill="'+bucket+'"'));
  assert.doesNotMatch(button,/<small|<p>/);
 }
});
test("Tests page keeps the existing responsive composition and supports reduced motion",()=>{
 assert.match(css,/grid-template-columns:repeat\(6,minmax\(0,1fr\)\)/);
 assert.match(enhancementCss,/@media\(max-width:700px\)/);
 assert.match(enhancementCss,/prefers-reduced-motion:reduce/);
 assert.match(enhancementCss,/--tests-art-opacity/);
});
