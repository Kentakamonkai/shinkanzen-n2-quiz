"use strict";
const test=require("node:test"),assert=require("node:assert/strict"),fs=require("node:fs"),path=require("node:path");
const read=n=>fs.readFileSync(path.join(__dirname,"..",n),"utf8");
const html=read("index.html"),app=read("app.js"),script=read("avatar-suggestions.js"),manager=read("kimatsu-avatar-manager.js"),worker=read("service-worker.js"),css=read("avatar-suggestions.css"),managerCss=read("kimatsu-avatar-manager.css");
test("floating companion opens one actionable random recommendation with comic dialogue",()=>{
 for(const id of ["dashboard-start","dashboard-n3-open","dashboard-vocabulary","dashboard-kanji","dashboard-theme-betsu"])assert.ok(script.includes('button:"'+id+'"'),id);
 assert.match(script,/function choose\(\)/);
 assert.match(script,/available=courseTwo\?SUBJECTS\.filter\(subject=>subject\.id!=="n3"&&subject\.id!=="vocab"\):SUBJECTS/);
 assert.match(script,/Math\.floor\(Math\.random\(\)\*available\.length\)/);
 assert.match(html,/id="avatar-suggestion-action"/);assert.match(html,/id="avatar-suggestion-subject"/);assert.match(html,/id="avatar-suggestion-speech"/);
 assert.doesNotMatch(html,/avatar-suggestions-kicker|avatar-suggestions-title|avatar-suggestions-lead/);
 assert.match(script,/if\(expressionChanged\)manager\.setExpression\(next\)/);
 assert.match(script,/expressionChanged=Boolean\(manager&&typeof manager\.setExpression==="function"\)/);assert.match(script,/"happy":"cheering"/);assert.match(script,/restoreExpression/);
 assert.doesNotMatch(html,/data-avatar-suggestion=/);assert.match(script,/button\?\.click\(\)/);
 assert.match(manager,/window\.KIMATSUAvatarSuggestions\?\.open\(\)/);
});
test("the small dashboard player-card avatar opens the character profile, not suggestions",()=>{
 assert.match(app,/if\(id==="dashboard-avatar"\)screen\("profile"\)/);
 assert.doesNotMatch(app,/if\(id==="dashboard-avatar"\)window\.KIMATSUAvatarSuggestions\?\.open\(\)/);
 assert.match(manager,/is-dashboard-interactive/);
});
test("comic teacher presentation overlaps the panel and remains responsive",()=>{
 assert.match(css,/avatar-suggestions-open/);assert.match(css,/avatar-suggestion-speech/);assert.match(css,/\.avatar-suggestion-speech:before/);
 assert.match(css,/@media\(max-width:680px\)/);assert.match(managerCss,/kimatsu-avatar-companion/);
 assert.match(html,/role="dialog" aria-modal="true" aria-label=/);
});
test("recommendation copy covers all 11 interface languages and positive avatar poses",()=>{
 for(const locale of ["fr","en","vi","zh-CN","zh-TW","ko","es","it","ne","my","be"])assert.ok(script.includes(locale+":{")||script.includes('"' + locale + '":{'),"missing "+locale);
 assert.match(script,/happy/);assert.match(script,/cheering/);
 const cacheName=worker.match(/const CACHE_NAME = ["\'](akamonkai-study-pwa-[^"\']+)["\']/)?.[1];
 assert.ok(cacheName,"service worker must declare a versioned PWA cache");
 assert.match(cacheName,/^akamonkai-study-pwa-v\d+$/);assert.match(worker,/avatar-suggestions\.js/);
});