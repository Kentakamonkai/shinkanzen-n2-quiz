const test=require("node:test");
const assert=require("node:assert/strict");
const fs=require("node:fs");
const path=require("node:path");
const vm=require("node:vm");
const root=path.join(__dirname,"..");
const html=fs.readFileSync(path.join(root,"index.html"),"utf8");
const app=fs.readFileSync(path.join(root,"app.js"),"utf8");
const ui=fs.readFileSync(path.join(root,"never-shown-questions.js"),"utf8");

test("settings expose a dedicated excluded-questions page and navigation",()=>{
 assert.match(html,/id="settings-never-shown-open"/);
 assert.match(html,/id="screen-never-shown"/);
 assert.match(html,/id="never-shown-list"/);
 assert.match(app,/\$\("settings-never-shown-open"\).*screen\("never-shown"\)/);
 assert.match(app,/\$\("never-shown-back"\).*screen\("settings"\)/);
});

test("new exclusions preserve a question snapshot and restore without deleting review history",()=>{
 assert.match(app,/entry\.neverShowQuestion=\{prompt:/);
 assert.match(app,/window\.getNeverShownQuestionEntries=/);
 assert.match(app,/window\.restoreNeverShownQuestion=/);
 assert.match(app,/delete entry\.neverShowAgain/);
 assert.match(app,/delete entry\.neverShowQuestion/);
});

test("excluded-question UI safely escapes content and has all eleven language variants",()=>{
 const window={};
 const document={readyState:"loading",addEventListener(){}};
 vm.runInNewContext(ui,{window,document,localStorage:{getItem(){return "fr";}}});
 assert.equal(window.NeverShownQuestions.escapeHtml('<img src=x onerror="x">'),"&lt;img src=x onerror=&quot;x&quot;&gt;");
 assert.equal(window.NeverShownQuestions.subjectName({}, "n3-grammar"),"文法N3");
 for(const language of ["fr","en","vi","zh-CN","zh-TW","ko","es","it","ne","my","be"])assert.ok(ui.includes(language+':{')||ui.includes('"'+language+'":{'),language+" translation exists");
});
