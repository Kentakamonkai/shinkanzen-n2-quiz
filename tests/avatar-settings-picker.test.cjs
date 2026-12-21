"use strict";
const test=require("node:test");
const assert=require("node:assert/strict");
const fs=require("node:fs");
const path=require("node:path");
const read=name=>fs.readFileSync(path.join(__dirname,"..",name),"utf8");
const html=read("index.html"),onboarding=read("onboarding.js"),settings=read("avatar-settings.js"),css=read("kimatsu-avatar-manager.css"),worker=read("service-worker.js");

test("the New Gen avatar picker is available in Settings",()=>{
 assert.match(html,/id="settings-avatar-catalog"/);
 assert.match(onboarding,/hosts=\["avatar-catalog","settings-avatar-catalog"\]/);
 assert.match(onboarding,/avatar\.closest\("#settings-avatar-catalog"\)/);
 assert.match(onboarding,/if\(saveSettings&&player\.setupComplete/);
 assert.match(onboarding,/player\.avatarId=numericId/);
 assert.match(onboarding,/savePlayer\(\);updateAvatar\(\);renderDashboard\(\)/);
});

test("changing the avatar preserves profile fields and notifies the companion",()=>{
 assert.match(onboarding,/player\.avatarCatalogVersion=window\.NewGenAvatarRuntime/);
 assert.match(onboarding,/kimatsu:player-avatar-updated/);
 assert.match(html,/id="avatar-settings-card"/);
});

test("avatar picker labels are translated in all 11 supported languages",()=>{
 for(const locale of ["fr","en","vi","zh-CN","zh-TW","ko","es","it","ne","my","be"])assert.ok(settings.includes(locale+":{")||settings.includes('"'+locale+'":{'),"missing "+locale);
 assert.match(settings,/data-avatar-picker/);
});

test("the settings picker has a bounded responsive grid and an updated PWA cache",()=>{
 assert.match(css,/\.avatar-settings-catalog/);
 assert.match(css,/max-height:440px/);
 assert.match(worker,/akamonkai-study-pwa-v11[3-9]/);
 assert.match(html,/onboarding\.js\?v=20261221-avatar-settings-picker1/);
});
