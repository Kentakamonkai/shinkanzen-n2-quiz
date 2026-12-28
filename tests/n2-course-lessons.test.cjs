"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const root = path.resolve(__dirname, "..");
const course = JSON.parse(fs.readFileSync(path.join(root, "courses/n2-lessons-11-20.json"), "utf8"));
const runtime = fs.readFileSync(path.join(root, "n2-course.js"), "utf8");
const html = fs.readFileSync(path.join(root, "index.html"), "utf8");

test("N2 course source contains exactly lessons 11–20 and 62 unique grammar points", () => {
  assert.equal(course.project, "KIMATSU");
  assert.equal(course.course, "N2");
  assert.equal(course.destination, "Cours > N2");
  assert.deepEqual(course.lessons.map(lesson => lesson.lesson_number), [11,12,13,14,15,16,17,18,19,20]);
  const points = course.lessons.flatMap(lesson => lesson.grammar_points);
  assert.equal(points.length, 62);
  assert.equal(new Set(points.map(point => point.id)).size, 62);
  for (const point of points) {
    assert.ok(point.pattern && point.meaning_fr && point.explanation_fr && point.formation);
    assert.ok(Array.isArray(point.examples) && point.examples.length > 0);
    for (const example of point.examples) assert.ok(example.japanese && example.translation_fr);
  }
});

test("Cours screen opens the N2 study material without wiring it into quiz banks", () => {
  assert.match(html, /id="course-n2-open"/);
  assert.match(html, /id="screen-course-n2"/);
  assert.match(html, /n2-course\.js\?v=/);
  assert.match(html, /n2-course\.css\?v=/);
  assert.match(runtime, /fetch\("\.\/courses\/n2-lessons-11-20\.json"/);
  assert.match(runtime, /window\.KIMATSU_N2_COURSE/);
  assert.doesNotMatch(runtime, /GRAMMAR_QUIZ_DATA|ACTIVE_QUIZ_DATA|startSession\(/);
});

test("non-French locales do not receive French translations as a fallback", () => {
  assert.match(runtime, /const fr=\(\)=>lang\(\)==="fr"/);
  assert.match(runtime, /この教材の翻訳は現在フランス語のみです/);
  assert.match(runtime, /fr\?esc\(p\.meaning_fr\)/);
});
