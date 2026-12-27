const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const root = path.resolve(__dirname, "..");
const app = fs.readFileSync(path.join(root, "app.js"), "utf8");
const course = fs.readFileSync(path.join(root, "course-structure.js"), "utf8");
const insights = fs.readFileSync(path.join(root, "progress-dashboard.js"), "utf8");

test("new sessions record the active study course", () => {
  assert.match(app, /state=\{lang:lang,courseId:activeCourseId\(\),experienceMode:/);
  assert.match(app, /const requestedLevel=String\(payload\.courseLevel\|\|""\)/);
  assert.match(app, /requestedLevel==="chuukyu2"\?"2":requestedLevel==="chuukyu1"\?"1":activeCourseId\(\)/);
  assert.match(app, /courseId,themeCourseLevel:courseId==="2"\?"chuukyu2":"chuukyu1",createdAt:payload\.createdAt/);
});

test("legacy sessions remain assigned to 中級1", () => {
  assert.match(app, /sessions\.map\(session=>\(\{\.\.\.session,courseId:String\(session\.courseId\)==="2"\?"2":"1"\}\)\)/);
});

test("personal progress, session history, and mistake notebook are course-scoped", () => {
  assert.match(app, /allSessions\(\)\.filter\(session=>String\(session\.courseId\|\|"1"\)===activeCourseId\(\)\)\.map\(session=>\(\{session,result:sessionSnapshot\(session\)\}\)\)/);
  assert.match(app, /loadSessions\(\)\.filter\(session=>String\(session\.courseId\|\|"1"\)===activeCourseId\(\)\)/);
  assert.match(app, /allSessions\(\)\.filter\(session=>String\(session\.courseId\|\|"1"\)===activeCourseId\(\)\)\.filter\(session=>!completedOnly/);
  assert.match(insights, /window\.KIMATSU_ACTIVE_COURSE==="2"\?"2":"1"/);
});

test("中級2 profile shortcuts open course-scoped personal pages", () => {
  for (const [id, destination] of [
    ["dashboard-progress-btn", "progress"],
    ["dashboard-sessions-btn", "sessions"],
    ["dashboard-mistakes-btn", "mistakes"]
  ]) {
    assert.ok(course.includes("'" + id + "': '" + destination + "'"));
  }
  assert.match(course, /localStorage\.setItem\('kimatsu-active-course', '2'\)/);
});
