"use strict";
const test=require("node:test");
const assert=require("node:assert/strict");
const fs=require("node:fs");
const path=require("node:path");
const html=fs.readFileSync(path.join(__dirname,"../index.html"),"utf8");
const start=html.indexOf('<section id="screen-tests"');
const end=html.indexOf('<section id="screen-courses"',start);
const screen=start>=0&&end>start?html.slice(start,end):"";
function buttonMarkup(id){
 const buttonStart=screen.indexOf('<button id="'+id+'"');
 if(buttonStart<0)return "";
 const buttonEnd=screen.indexOf("</button>",buttonStart);
 return buttonEnd<0?"":screen.slice(buttonStart,buttonEnd+"</button>".length);
}
test("Tests page contains only the requested heading, navigation, prompt and five subjects",()=>{
 assert.ok(screen.includes('<h1 data-home-revision="testsTitle">Tests</h1>'));
 assert.ok(screen.includes('id="tests-back"'));
 assert.ok(screen.includes('data-home-revision="chooseSubject"'));
 assert.doesNotMatch(screen,/STUDY ZONE|ZONE DE RÉVISION|Révisions|試験対策/);
 assert.doesNotMatch(screen,/<small|class="availability"|revision-icon/);
 const ids=["dashboard-n3-open","dashboard-start","dashboard-vocabulary","dashboard-kanji","dashboard-theme-betsu"];
 const positions=ids.map(id=>screen.indexOf('id="'+id+'"'));
 assert.ok(positions.every((position,index)=>position>=0&&(index===0||position>positions[index-1])));
});
test("Tests subject cards expose only their Japanese subject title",()=>{
 const ids=["dashboard-n3-open","dashboard-start","dashboard-vocabulary","dashboard-kanji","dashboard-theme-betsu"];
 const buttons=ids.map(buttonMarkup);
 assert.equal(buttons.length,5);
 buttons.forEach(button=>assert.ok(button.includes("<strong>")&&button.includes("</strong>")));
 buttons.forEach(button=>assert.doesNotMatch(button,/<small|<span|<p>/));
});
