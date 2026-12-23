"use strict";
const test=require("node:test");
const assert=require("node:assert/strict");
const fs=require("node:fs");
const path=require("node:path");
const read=name=>fs.readFileSync(path.join(__dirname,"..",name),"utf8");
const html=read("index.html"),onboarding=read("onboarding.js"),styles=read("styles.css");

test("profile title rendering tolerates the removed legacy profile-title node",()=>{
 assert.match(onboarding,/const profileTitle=\$\("profile-title"\);if\(profileTitle\)profileTitle\.textContent=/);
 assert.match(onboarding,/\$\("title-gallery"\)\.innerHTML=/);
 assert.match(onboarding,/\$\("title-count"\)/);
});

test("avatar changes are no longer mounted on the character profile but remain in Settings",()=>{
 assert.doesNotMatch(onboarding,/function mountAvatarChangeControl\(/);
 assert.doesNotMatch(onboarding,/avatarProfileObserver/);
 assert.match(html,/id="settings-avatar-catalog"/);
 assert.match(html,/id="avatar-settings-card"/);
});

test("profile companion position and player shortcut labels have explicit centering rules",()=>{
 assert.match(styles,/\.player-shortcut-item \.player-shortcut-hint\{[\s\S]*?text-align:center!important/);
 assert.match(styles,/body:has\(#screen-profile\.active\) \.kimatsu-avatar-companion\{bottom:48px!important\}/);
 assert.match(styles,/body:has\(#screen-profile\.active\) \.kimatsu-avatar-companion\{bottom:calc\(118px \+ env\(safe-area-inset-bottom\)\)!important\}/);
});
