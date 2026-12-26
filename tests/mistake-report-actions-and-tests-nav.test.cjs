"use strict";
const test=require("node:test");
const assert=require("node:assert/strict");
const fs=require("node:fs");
const path=require("node:path");
const root=path.join(__dirname,"..");
const app=fs.readFileSync(path.join(root,"app.js"),"utf8");
const html=fs.readFileSync(path.join(root,"index.html"),"utf8");
const css=fs.readFileSync(path.join(root,"styles.css"),"utf8");

test("Tests is visibly prioritized in the bottom navigation without removing other destinations",()=>{
 const start=html.indexOf('<nav id="mobile-nav"');
 const end=html.indexOf("</nav>",start);
 assert.notEqual(start,-1,"mobile navigation exists");
 assert.notEqual(end,-1,"mobile navigation closes");
 const nav=html.slice(start,end);
 for(const destination of ['data-screen="progress"','data-screen="tests"','data-screen="profile"']) assert.ok(nav.includes(destination),destination+" remains available");
 assert.ok(css.includes('#mobile-nav.mobile-nav.visible button[data-screen="tests"]'));
 assert.ok(css.includes("flex:1.65 1 0"));
 assert.ok(css.includes("width:52px"));
});

test("each recorded mistake occurrence exposes a report action backed by the existing report endpoint",()=>{
 assert.ok(app.includes("reportData:{subject_id:"));
 assert.ok(app.includes('class="mistake-report-btn" data-mistake-report-key='));
 assert.ok(app.includes("function reportMistakeOccurrence(itemKey,occurrenceIndex)"));
 assert.ok(app.includes('window.collectiveSync?.reportQuestion?.({...data,report_type:"problem",issue_details:details.trim()})'));
 assert.ok(app.includes('host.addEventListener("click",event=>{const button=event.target.closest("[data-mistake-report-key]")'));
});
