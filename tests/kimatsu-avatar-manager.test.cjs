const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const read = name => fs.readFileSync(path.join(__dirname, "..", name), "utf8");
const manager = read("kimatsu-avatar-manager.js");
const html = read("index.html");
const worker = read("service-worker.js");

test("the central avatar manager reads the existing player profile without changing its schema", () => {
  assert.match(manager, /n2-player-profile-v1/);
  assert.match(manager, /profile\.avatarId/);
  assert.match(manager, /100/);
  assert.match(manager, /144/);
  assert.doesNotMatch(manager, /localStorage\.setItem|savePlayer|xp\s*=|completed\s*=/);
});

test("the companion is restricted to the real dashboard and preserves its current expression", () => {
  assert.match(manager, /screen-dashboard/);
  assert.match(manager, /dashboardIsActive/);
  assert.match(manager, /expression = "neutral"/);
  assert.match(manager, /target\.dataset\.expression = expression/);
  assert.match(manager, /MutationObserver/);
  assert.match(manager, /if \(avatarId !== nextId\) expression = "neutral"/);
});

test("the manager consumes the approved reaction events and all six expressions", () => {
  for (const event of ["kimatsu:avatar-reaction", "kimatsu:avatar-session-completed"]) {
    assert.ok(manager.includes(event), event + " listener should exist");
  }
  for (const expression of ["neutral", "happy", "surprised", "sad", "angry", "cheering"]) {
    assert.ok(manager.includes('"' + expression + '"'), expression + " should be supported");
  }
  assert.match(manager, /NewGenAvatarRuntime\.renderInto/);
  assert.match(manager, /NewGenAvatarRuntime\?\.getEntries/);
});

test("the manager script and companion stylesheet are loaded and precached", () => {
  assert.match(html, /kimatsu-avatar-manager\.js/);
  assert.match(html, /kimatsu-avatar-manager\.css/);
  assert.match(worker, /\.\/kimatsu-avatar-manager\.js/);
  assert.match(worker, /\.\/kimatsu-avatar-manager\.css/);
});
