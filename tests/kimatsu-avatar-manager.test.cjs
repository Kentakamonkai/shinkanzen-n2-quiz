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
  assert.match(manager, /profile\\.avatarId/);
  assert.match(manager, /100/);
  assert.match(manager, /144/);
  assert.doesNotMatch(manager, /localStorage\\.setItem|savePlayer|xp\\s*=|completed\\s*=/);
});

test("the New Gen companion is global and independent of the active screen", () => {
  assert.match(manager, /kimatsu-avatar-companion/);
  assert.doesNotMatch(manager, /dashboardIsActive|screen-dashboard/);
  assert.match(manager, /target\\.hidden = !preference\\("visible", true\\)/);
  assert.match(manager, /if \\(avatarId !== nextId\\) expression = "neutral"/);
});

test("the manager consumes the approved reaction events and all six expressions", () => {
  for (const event of ["kimatsu:avatar-reaction", "kimatsu:avatar-session-completed", "kimatsu:avatar-session-started"]) {
    assert.ok(manager.includes(event), event + " listener should exist");
  }
  for (const expression of ["neutral", "happy", "surprised", "sad", "angry", "cheering"]) {
    assert.ok(manager.includes('"' + expression + '"'), expression + " should be supported");
  }
  assert.match(manager, /NewGenAvatarRuntime\\.renderInto/);
  assert.match(manager, /NewGenAvatarRuntime\\?\\.getEntries/);
});

test("the global companion remains non-interactive and respects mobile safe areas and reduced motion", () => {
  const css = read("kimatsu-avatar-manager.css");
  assert.match(css, /pointer-events:\\s*none/);
  assert.match(css, /env\\(safe-area-inset-bottom\\)/);
  assert.match(css, /prefers-reduced-motion:\\s*reduce/);
  assert.match(css, /bottom:\\s*calc\\(76px \\+ env\\(safe-area-inset-bottom\\)\\)/);
});

test("the manager script and companion stylesheet are loaded and precached with a refreshed PWA cache", () => {
  assert.match(html, /kimatsu-avatar-manager\\.js\\?v=20261221-avatar-quiz-lifecycle1/);
  assert.match(html, /kimatsu-avatar-manager\\.css\\?v=20261221-avatar-quiz-lifecycle1/);
  assert.ok(worker.includes("./kimatsu-avatar-manager.js"));
  assert.ok(worker.includes("./kimatsu-avatar-manager.css"));
  assert.match(worker, /akamonkai-study-pwa-v109/);
});

test("the manager resets to neutral on each new question and when a quiz is exited", () => {
  assert.ok(manager.includes("function resetToNeutral()"));
  assert.ok(manager.includes("kimatsu:avatar-question-started"));
  assert.ok(manager.includes("kimatsu:avatar-session-exited"));
  assert.ok(manager.includes("bubble.hidden = true"));
});

test("the companion is enlarged on desktop and mobile", () => {
  const css = read("kimatsu-avatar-manager.css");
  assert.ok(css.includes("width: clamp(140px, 16vw, 196px)"));
  assert.ok(css.includes("width: 104px"));
});

test("the companion tracks study context and only opens dialogue for meaningful moments", () => {
  assert.match(manager, /sessionStats = \\{ answerCount: 0, correctStreak: 0, wrongStreak: 0 \\}/);
  assert.match(manager, /first-correct/);
  assert.match(manager, /comeback/);
  assert.match(manager, /correctStreak % 5 === 0/);
  assert.match(manager, /first-error/);
  assert.match(manager, /kind === "skipped" \\|\\| kind === "timeout"/);
  assert.match(manager, /if \\(context\\) showDialogue/);
  assert.match(manager, /subject: currentSubject/);
});
