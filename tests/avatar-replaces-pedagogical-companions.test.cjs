"use strict";

const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { test } = require("node:test");

const root = path.resolve(__dirname, "..");
const read = (file) => fs.readFileSync(path.join(root, file), "utf8");

test("the New Gen avatar fully replaces the pedagogical panda UI", () => {
  const html = read("index.html");
  const app = read("app.js");
  assert.doesNotMatch(html, /study-companion\.js|mascot-stage|home-panda|pause-panda|panda-chibi-happy\.svg/);
  assert.match(app, /const PANDA_VOCAB=/, "keep the vocabulary import dictionary used by canonical migration");
  assert.doesNotMatch(app, /PANDA_LINES|PANDA_EXTRA|function pandaVocabulary|setMascot\(|pickLocalizedPanda\(|updateHomePandaLine\(/);
  assert.doesNotMatch(app, /pandaBags|panda-tick/);
  const startSession = app.slice(app.indexOf("function startSession("), app.indexOf("function current()", app.indexOf("function startSession(")));
  assert.match(startSession, /saveSession\(\)/, "new quiz sessions must still be persisted");
  assert.match(startSession, /renderQuestion\(\)/, "the first question must still render");
  assert.match(startSession, /screen\("quiz"\)/, "starting a session must open the quiz screen");
  assert.match(startSession, /kimatsu:avatar-session-started/, "starting a session must reset the global avatar expression");
  assert.doesNotMatch(startSession, /setMascot\(/, "the retired panda reaction system must stay removed");
});

test("quiz reactions are handled by the New Gen avatar event channel", () => {
  const app = read("app.js");
  const manager = read("kimatsu-avatar-manager.js");
  assert.match(app, /kimatsu:avatar-reaction/);
  assert.match(manager, /kimatsu:avatar-reaction/);
  for (const expression of ["neutral", "happy", "surprised", "sad", "angry", "cheering"]) {
    assert.ok(manager.includes(expression), "missing New Gen expression: " + expression);
  }
});

test("the retired suggestion system and its assets are absent from the PWA shell", () => {
  const worker = read("service-worker.js");
  assert.equal(fs.existsSync(path.join(root, "assets/panda-chibi-happy.svg")), false);
  assert.equal(fs.existsSync(path.join(root, "assets/panda-chibi-worried.svg")), false);
  assert.doesNotMatch(worker, /study-companion\.js|panda-chibi-happy\.svg|panda-chibi-worried\.svg/);
  assert.match(worker, /akamonkai-study-pwa-v11[3-9]/);
  assert.match(worker, /\.\/avatar-dialogue-library\.js/);
});
