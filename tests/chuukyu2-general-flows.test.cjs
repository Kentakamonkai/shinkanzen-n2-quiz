const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const root = path.resolve(__dirname, "..");
const read = file => fs.readFileSync(path.join(root, file), "utf8");
const app = read("app.js");
const course = read("course-structure.js");
const mixed = read("random-all-quiz.js");
const suggestions = read("avatar-suggestions.js");

test("中級2 dashboard exposes only the explicitly connected course controls", () => {
  for (const id of ["dashboard-courses-btn", "dashboard-tests-btn", "random-all-start"]) {
    assert.ok(course.includes("'" + id + "'"), "missing enabled dashboard control " + id);
  }
  assert.match(course, /game-card\[data-mode\]/);
  assert.match(course, /data-random-count/);
  assert.match(course, /document\.body\.append\(arcadeDialog\)/);
  assert.match(course, /clone\.querySelectorAll\('#chuukyu2-mini-game-dialog'\)/);
  assert.match(course, /dashboard-progress-btn/);
  assert.match(course, /dashboard-sessions-btn/);
  assert.match(course, /dashboard-mistakes-btn/);
});

test("中級2 Tests hides N3 and the independent pending 語彙 subject", () => {
  assert.match(app, /name==="n3-world"&&activeCourseId\(\)==="2"/);
  assert.match(app, /\["dashboard-n3-open","dashboard-vocabulary"\]/);
  assert.match(app, /subject\.hidden=courseTwo/);
  assert.match(app, /function openN3World\(\)\{if\(activeCourseId\(\)==="2"\)/);
});

test("mixed quiz collection uses the 中級2 テーマ別 banks without N3 or standalone 語彙", () => {
  assert.match(mixed, /function activeCourseTwo\(\)/);
  assert.match(mixed, /if\(!courseTwo\)\{[\s\S]*?N3_QUIZ_DATA/);
  assert.match(mixed, /if\(!courseTwo\)\{[\s\S]*?VOCABULARY_QUIZ_DATA/);
  assert.match(mixed, /THEME_BETSU_CHUUKYU2_DATA/);
  assert.match(mixed, /vocabulary_questions/);
  assert.match(mixed, /theme2\?\.questions/);
  assert.match(mixed, /activeSubjectOrder\(\)/);
  assert.match(mixed, /\["文法N2","テーマ別","漢字"\]/);
});

test("中級2 companion recommendations exclude N3 and independent 語彙 only for course 2", () => {
  assert.match(suggestions, /available=courseTwo\?SUBJECTS\.filter\(subject=>subject\.id!=="n3"&&subject\.id!=="vocab"\):SUBJECTS/);
});

test("the existing 中級2 テーマ別 question bank remains unchanged and available", () => {
  const context = { window: {} };
  vm.runInNewContext(read("theme-betsu-chuukyu2-data.js"), context);
  const bank = context.window.THEME_BETSU_CHUUKYU2_DATA;
  assert.equal(bank.questions.length, 338);
  assert.equal(bank.vocabulary_questions.length, 236);
  assert.equal(bank.kanji_questions.flatMap(group => group.questions).length, 188);
});
