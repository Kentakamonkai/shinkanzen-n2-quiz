const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const read = name => fs.readFileSync(path.join(__dirname, "..", name), "utf8");
const app = read("app.js");
const reactions = read("avatar-reactions.js");
const html = read("index.html");
const worker = read("service-worker.js");

test("quiz answers emit one avatar reaction with the approved expression mapping", () => {
  assert.match(app, /function answer\(choice\)/);
  assert.match(app, /wrongStreak\+\+/);
  assert.match(app, /wrongStreak>=3\?"angry"/);
  assert.match(app, /selected===-1\?"neutral"/);
  assert.match(app, /"happy"/);
  assert.match(app, /"sad"/);
  assert.match(app, /kimatsu:avatar-reaction/);
});

test("the anger reaction is triggered by repeated errors, never by blaming the learner", () => {
  assert.match(reactions, /Mais cette question est trop dure/);
  assert.match(reactions, /C'est quoi cette question/);
  assert.doesNotMatch(reactions, /Tu es nul|C'est de ta faute|Tu ne comprends rien/i);
  assert.match(reactions, /detail\.expression === "angry"/);
});

test("the anger dialogue has a translation for every supported interface language", () => {
  for (const locale of ["fr", "en", "vi", "zh-CN", "zh-TW", "ko", "es", "it", "ne", "my", "be"]) {
    assert.match(reactions, new RegExp('(?:^|[\\s{,])(?:"' + locale + '"|' + locale + ')\\s*:'));
  }
});

test("quiz answer feedback no longer injects a second avatar portrait", () => {\n  assert.doesNotMatch(reactions, /showAnswerReaction/);\n  assert.match(reactions, /showSessionReaction/);\n});\n\ntest("session completion displays the cheering pose and 頑張って", () => {
  assert.match(app, /kimatsu:avatar-session-completed/);
  assert.match(app, /expression:"cheering"/);
  assert.match(app, /message:"頑張って"/);
  assert.match(reactions, /detail\.message \|\| "頑張って"/);
});

test("reaction assets are loaded and precached by the PWA", () => {
  assert.match(html, /avatar-reactions\.js/);
  assert.match(html, /avatar-reactions\.css/);
  assert.match(worker, /"\.\/avatar-reactions\.js"/);
  assert.match(worker, /"\.\/avatar-reactions\.css"/);
});
