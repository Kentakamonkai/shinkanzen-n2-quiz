"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const onboarding = fs.readFileSync(path.join(__dirname, "..", "onboarding.js"), "utf8");
const admin = fs.readFileSync(path.join(__dirname, "..", "admin.js"), "utf8");

test("new player onboarding never falls back to the legacy emoji catalog", () => {
  const renderBlock = onboarding.slice(onboarding.indexOf("function renderAvatarCatalog"), onboarding.indexOf("function updatePlayerCreateButton"));
  assert.match(renderBlock, /avatar-catalog-unavailable/);
  assert.doesNotMatch(renderBlock, /AVATARS\.map/);
  assert.match(onboarding, /window\.selectedAvatarId<100/);
});

test("legacy migration is explicit and only changes avatar fields on the existing profile object", () => {
  assert.match(onboarding, /player\.avatarId=selected;player\.avatarCatalogVersion=/);
  assert.match(onboarding, /player\.setupComplete&&\(!Number\.isInteger\(Number\(player\.avatarId\)\)/);
  assert.match(onboarding, /savePlayer\(\);renderDashboard\(\)/);
  assert.match(onboarding, /collectiveSync\?\.setPlayerNickname/);
  assert.match(onboarding, /dialog\.addEventListener\("cancel",event=>event\.preventDefault\(\)\)/);
});

test("avatar picker uses the canonical 58-entry catalog and supports later changes", () => {
  assert.match(onboarding, /entries\.length!==58/);
  assert.match(onboarding, /kimatsu-change-avatar/);
  assert.match(onboarding, /NewGenAvatarRuntime\.hydrate\(dialog\)/);
});

test("admin avatar report distinguishes New Gen from legacy catalog IDs", () => {
  assert.match(admin, /2026-12-new-gen-v1/);
  assert.match(admin, /2026-12-pack-v1/);
  assert.match(admin, /validId\(x,100,157\)/);
  assert.match(admin, /validId\(x,0,19\)/);
});
