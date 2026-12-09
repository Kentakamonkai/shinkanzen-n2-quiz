"use strict";

const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { test } = require("node:test");

const app = fs.readFileSync(path.join(__dirname, "..", "app.js"), "utf8");

function extractFunction(source, name) {
  const start = source.indexOf("function " + name + "(");
  assert.notEqual(start, -1, "missing function " + name);
  const open = source.indexOf("{", start);
  let depth = 0;
  for (let i = open; i < source.length; i++) {
    if (source[i] === "{") depth++;
    else if (source[i] === "}" && --depth === 0) return source.slice(start, i + 1);
  }
  throw new Error("cannot extract " + name);
}

test("legacy session snapshots retain the exact mixed question bank", () => {
  const startSession = extractFunction(app, "startSession");
  assert.match(startSession, /randomAllQuestionBank:isRandomAll\?bank\.questions\.slice\(\):null/);
  assert.match(startSession, /bossQuestionBank:isBossMixed\?bank\.questions\.slice\(\):null/);
  assert.match(startSession, /smartQuestionBank:isSmartReview\?bank\.questions:null/);
});

test("session restoration selects the saved bank snapshot before rendering", () => {
  const sessionQuizBank = extractFunction(app, "sessionQuizBank");
  assert.match(sessionQuizBank, /subjectId==="random-all".*randomAllQuestionBank/s);
  assert.match(sessionQuizBank, /subjectId==="smart-review".*smartQuestionBank/s);
  assert.match(sessionQuizBank, /subjectId==="boss-mix".*bossQuestionBank/s);
  const resumeSession = extractFunction(app, "resumeSession");
  assert.match(resumeSession, /const restoredBank=sessionQuizBank\(session\)/);
  assert.ok(resumeSession.indexOf("window.ACTIVE_QUIZ_DATA=restoredBank") < resumeSession.indexOf("renderQuestion()"));
});

test("session serialization keeps the legacy payload and position-keyed answers intact", () => {
  const saveSession = extractFunction(app, "saveSession");
  assert.match(saveSession, /JSON\.parse\(JSON\.stringify\(state\)\)/);
  assert.match(saveSession, /localStorage\.setItem\(SESSIONS_KEY,JSON\.stringify\(sessions/);
  const snapshot = extractFunction(app, "sessionSnapshot");
  assert.match(snapshot, /session\.order/);
  assert.match(snapshot, /answers\[position\]/);
  assert.match(snapshot, /questionIndex/);
});

test("canonical runtime and legacy adapter load after every legacy consumer", () => {
  const html = fs.readFileSync(path.join(__dirname, "..", "index.html"), "utf8");
  const required = [
    "exam-calendar.js",
    "scripts/kotoba-canonical-runtime.js",
    "scripts/kotoba-canonical-legacy-adapter.js",
    "scripts/kotoba-canonical-browser-bootstrap.js",
    "scripts/kotoba-main-consumer-adapter.js"
  ].map(path => html.indexOf(path));
  assert.ok(required.every(index => index >= 0), "all runtime scripts are present");
  assert.deepEqual(required, required.slice().sort((a, b) => a - b));
});
