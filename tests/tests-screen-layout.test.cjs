"use strict";
const test=require("node:test");
const assert=require("node:assert/strict");
const fs=require("node:fs");
const path=require("node:path");
const html=fs.readFileSync(path.join(__dirname,"../index.html"),"utf8");
const css=fs.readFileSync(path.join(__dirname,"../styles.css"),"utf8");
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
test("Each subject card has a typographic title and no former leaf artwork",()=>{
 const ids=["dashboard-n3-open","dashboard-start","dashboard-vocabulary","dashboard-kanji","dashboard-theme-betsu"];
 ids.map(buttonMarkup).forEach(button=>{
  assert.match(button,/<strong class="tests-card-title">[\s\S]*?<\/strong>/);
  assert.doesNotMatch(button,/tests-card-art|tests-card-decoration|<svg/);
  assert.doesNotMatch(button,/<small|<p>|aria-label="[^"]+"/);
 });
});
test("Tests page uses the light airy palette, responsive card grid and reduced-motion support",()=>{
 assert.match(css,/Joyful subject-selection studio/);
 assert.match(css,/grid-template-columns:repeat\(6,minmax\(0,1fr\)\)/);
 assert.match(css,/@media\(max-width:700px\)/);
 assert.match(css,/prefers-reduced-motion:reduce/);
 assert.match(css,/tests-card--n3/);
});
