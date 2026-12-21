const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const read = name => fs.readFileSync(path.join(__dirname, "..", name), "utf8");
const reactions = read("avatar-reactions.js");
const app = read("app.js");
const html = read("index.html");
const worker = read("service-worker.js");

test("the New Gen reaction layer listens to shared answer events only through the floating companion", () => {
  assert.doesNotMatch(reactions, /showAnswerReaction/);
  assert.doesNotMatch(reactions, /addEventListener\\("kimatsu:avatar-reaction"/);
  assert.match(reactions, /showSessionReaction/);
});
test("the anger dialogue has a translation for every supported interface language", () => {
  for (const locale of ["fr", "en", "vi", "zh-CN", "zh-TW", "ko", "es", "it", "ne", "my", "be"]) assert.match(reactions, new RegExp('(?:^|[\\\\s{,])(?:"' + locale + '"|' + locale + ')\\\\s*:'));
});
test("session completion displays the cheering pose and 頑張って", () => {
  assert.match(app, /kimatsu:avatar-session-completed/); assert.match(app, /expression:"cheering"/); assert.match(app, /message:"頑張って"/);
  assert.match(reactions, /detail.message \\|\\| "頑張って"/);
});
test("reaction assets are loaded and precached by the PWA", () => {
  assert.match(html, /avatar-reactions\\.js/); assert.match(html, /avatar-reactions\\.css/); assert.match(worker, /"\\.\\/avatar-reactions\\.js"/); assert.match(worker, /"\\.\\/avatar-reactions\\.css"/);
});
