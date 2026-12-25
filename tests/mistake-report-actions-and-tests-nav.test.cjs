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
 const nav=html.match(/<nav id="mobile-nav"[\\s\\S]*?<\\/nav>/)?.[0]||"";
 assert.deepEqual([...nav.matchAll(/data-screen="([^"]+)"/g)].map(m=>m[1]),["progress","tests","profile"]);
 assert.match(css,/#mobile-nav\\.mobile-nav\\.visible button\\[data-screen="tests"\\][\\s\\S]*?flex:1\\.65/);
 assert.match(css,/button\\[data-screen="tests"\\] \\.mobile-nav-icon--exam[\\s\\S]*?width:52px/);
});

test("each recorded mistake occurrence exposes a report action backed by the existing report endpoint",()=>{
 assert.match(app,/reportData:\\{subject_id:/);
 assert.match(app,/class="mistake-report-btn" data-mistake-report-key=/);
 assert.match(app,/function reportMistakeOccurrence\\(/);
 assert.match(app,/window\\.collectiveSync\\?\\.reportQuestion\\?\\.\\(\\{\\.\\.\\.data,report_type:"problem",issue_details:details\\.trim\\(\\)\\}\\)/);
 assert.match(app,/host\\.addEventListener\\("click",event=>\\{const button=event\\.target\\.closest\\("\\[data-mistake-report-key\\]"\\)/);
});
