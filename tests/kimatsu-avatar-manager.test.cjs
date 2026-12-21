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
  assert.match(manager, /157/);
  assert.doesNotMatch(manager, /localStorage\.setItem|savePlayer|xp\s*=|completed\s*=/);
});

test("the New Gen companion stays visible across screens but becomes interactive only on the dashboard", () => {
  assert.match(manager, /kimatsu-avatar-companion/);
  assert.match(manager, /screen-dashboard/);
  assert.match(manager, /is-dashboard-interactive/);
  assert.match(manager, /is-quiz-screen/);
  assert.match(manager, /window\.KIMATSUAvatarSuggestions\?\.open\(\)/);
  assert.match(manager, /observe\(document\.body,\s*\{\s*attributes:\s*true,\s*attributeFilter:\s*\["class"\],\s*subtree:\s*true/);
  assert.match(manager, /event\.key === "Enter" \|\| event\.key === " "/);
  assert.match(manager, /target\.hidden = false/);
  assert.doesNotMatch(manager, /preference\(/);
  assert.match(manager, /if \(avatarId !== nextId\) expression = "neutral"/);
});

test("the manager consumes the approved reaction events and all six expressions", () => {
  for (const event of ["kimatsu:avatar-reaction", "kimatsu:avatar-session-completed", "kimatsu:avatar-session-started"]) {
    assert.ok(manager.includes(event), event + " listener should exist");
  }
  for (const expression of ["neutral", "happy", "surprised", "sad", "angry", "cheering"]) {
    assert.ok(manager.includes('"' + expression + '"'), expression + " should be supported");
  }
  assert.match(manager, /NewGenAvatarRuntime\.renderInto/);
  assert.match(manager, /NewGenAvatarRuntime\?\.getEntries/);
});

test("the companion is non-interactive outside the dashboard, clickable on the dashboard, and lower during quizzes", () => {
  const css = read("kimatsu-avatar-manager.css");
  assert.match(css, /pointer-events:\s*none/);
  assert.match(css, /is-dashboard-interactive\s*\{\s*pointer-events:\s*auto;\s*cursor:\s*pointer/);
  assert.match(css, /is-quiz-screen\s*\{\s*bottom:\s*max\(4px/);
  assert.match(css, /bottom:\s*calc\(76px \+ env\(safe-area-inset-bottom\)\)/);
  assert.match(css, /prefers-reduced-motion:\s*reduce/);
});

test("the manager script and companion stylesheet are loaded and precached with a refreshed PWA cache", () => {
  assert.match(html, /kimatsu-avatar-manager\.js\?v=20261221-avatar-companion-interaction1/);
  assert.match(html, /kimatsu-avatar-manager\.css\?v=20261221-avatar-companion-interaction1/);
  assert.match(worker, /\.\/kimatsu-avatar-manager\.js/);
  assert.match(worker, /\.\/kimatsu-avatar-manager\.css/);
  assert.match(worker, /akamonkai-study-pwa-v11[3-9]/);
});

test("the companion tracks study context and only opens dialogue for meaningful moments", () => {
  assert.match(manager, /sessionStats = \{ answerCount: 0, correctStreak: 0, wrongStreak: 0 \}/);
  assert.match(manager, /first-correct/);
  assert.match(manager, /comeback/);
  assert.match(manager, /correctStreak % 5 === 0/);
  assert.match(manager, /first-error/);
  assert.match(manager, /kind === "skipped" \|\| kind === "timeout"/);
  assert.match(manager, /if \(context\) showDialogue/);
  assert.doesNotMatch(manager, /preference\(/);
  assert.match(manager, /subject: currentSubject/);
});

test("the manager resets to neutral on every new question and when a quiz is exited", () => {
  assert.ok(manager.includes("function resetToNeutral()"));
  assert.ok(manager.includes("kimatsu:avatar-question-started"));
  assert.ok(manager.includes("kimatsu:avatar-session-exited"));
  assert.ok(manager.includes("bubble.hidden = true"));
});
test("the companion is enlarged on desktop and mobile", () => {
  const css = read("kimatsu-avatar-manager.css");
  assert.ok(css.includes("width: clamp(180px, 20vw, 240px)"));
  assert.ok(css.includes("width: 128px"));
});
