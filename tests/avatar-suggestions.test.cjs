"use strict";
const test=require("node:test"),assert=require("node:assert/strict"),fs=require("node:fs"),path=require("node:path");
const read=n=>fs.readFileSync(path.join(__dirname,"..",n),"utf8");
const html=read("index.html"),app=read("app.js"),script=read("avatar-suggestions.js"),worker=read("service-worker.js"),css=read("kimatsu-avatar-manager.css");
test("dashboard companion opens revision suggestions by mouse and keyboard",()=>{assert.match(app,/id==="dashboard-avatar"\)window\.KIMATSUAvatarSuggestions\?\.open\(\)/);assert.match(html,/id="avatar-suggestions-dialog"/);assert.match(script,/function open\(\)/);assert.match(script,/Escape/);});
test("suggestion actions route to existing study screens and profile",()=>{for(const id of ["dashboard-mistakes-btn","dashboard-sessions-btn","dashboard-tests-btn"])assert.ok(script.includes(id));assert.match(script,/data-mode="smart"/);assert.match(app,/kimatsu:avatar-open-profile/);});
test("suggestion copy covers all 11 interface languages",()=>{for(const locale of ["fr","en","vi","zh-CN","zh-TW","ko","es","it","ne","my","be"])assert.ok(script.includes(locale+":{")||script.includes('"'+locale+'":{'),"missing "+locale);assert.match(script,/data-suggestion-copy/);});
test("suggestion dialog is responsive, accessible, and precached",()=>{assert.match(html,/role="dialog" aria-modal="true"/);assert.match(css,/\.avatar-suggestions-overlay/);assert.match(css,/prefers-reduced-motion/);assert.match(worker,/avatar-suggestions\.js/);assert.match(worker,/akamonkai-study-pwa-v111/);});
