"use strict";
const test=require("node:test");
const assert=require("node:assert/strict");
const fs=require("node:fs");
const html=fs.readFileSync(require("node:path").join(__dirname,"../index.html"),"utf8");
const screen=html.match(/<section id="screen-tests"[\\s\\S]*?<\\/section>\\s*<section id="screen-courses"/)?.[0]||"";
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
 const buttons=[...screen.matchAll(/<button id="dashboard-(?:n3-open|start|vocabulary|kanji|theme-betsu)"[\\s\\S]*?<\\/button>/g)].map(match=>match[0]);
 assert.equal(buttons.length,5);
 buttons.forEach(button=>assert.match(button,/<strong>[^<]+<\\/strong>/));
 buttons.forEach(button=>assert.doesNotMatch(button,/<small|<span|<p>/));
});
