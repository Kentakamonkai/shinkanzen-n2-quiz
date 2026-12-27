"use strict";
const test=require("node:test");
const assert=require("node:assert/strict");
const fs=require("node:fs");
const path=require("node:path");
const root=path.resolve(__dirname,"..");
const migration=fs.readFileSync(path.join(root,"supabase/migrations/20261227000100_course_scoped_collective_stats.sql"),"utf8");
const sync=fs.readFileSync(path.join(root,"collective-sync.js"),"utf8");
const dashboard=fs.readFileSync(path.join(root,"collective-dashboard.js"),"utf8");
const app=fs.readFileSync(path.join(root,"app.js"),"utf8");

test("collective storage has a course dimension and all legacy rows are assigned to 中級1",()=>{
 for(const table of ["group_answer_events","group_question_stats","group_session_completions","group_canonical_question_stats"]){
  assert.match(migration,new RegExp("alter table public\\."+table+"\\s+add column course_id text not null default '1'"));
  assert.match(migration,new RegExp("primary key \\([^)]*course_id[^)]*\\)"));
 }
 assert.match(migration,/Existing rows are explicitly assigned to 中級1/);
 assert.match(migration,/course_id text not null default '1'/);
});

test("course-scoped write RPCs validate course IDs and include course in idempotency keys",()=>{
 assert.match(migration,/record_group_answer_scoped\\([\\s\\S]*?p_course_id text\\)/);
 assert.match(migration,/record_group_session_scoped\\([\\s\\S]*?p_course_id text\\)/);
 assert.match(migration,/p_course_id not in \\('1','2'\\)/);
 assert.match(migration,/on conflict \\(user_id, session_id, question_key, course_id\\) do nothing/);
 assert.match(migration,/on conflict \\(user_id, session_id, course_id\\) do nothing/);
 assert.match(sync,/record_group_answer_scoped/);
 assert.match(sync,/record_group_session_scoped/);
 assert.match(sync,/p_course_id: String\\(quizState\\.courseId\\) === "2" \\? "2" : "1"/);
 assert.match(sync,/Object\\.assign\\(\\{ p_course_id: "1" \\}, task\\.args \\|\\| \\{\\}\\)/);
});

test("every collective read surface filters by course and legacy RPCs stay on course 1",()=>{
 for(const name of ["get_group_overview_scoped","get_group_weak_points_scoped","get_group_subject_stats_scoped","get_group_daily_stats_scoped","get_group_recent_activity_scoped","get_group_canonical_weak_points_scoped"]) assert.ok(migration.includes(name));
 assert.match(migration,/get_group_overview_scoped\\('1'\\)/);
 assert.match(migration,/get_group_weak_points_scoped\\('1', p_limit\\)/);
 assert.match(migration,/get_group_daily_stats_scoped\\('1', p_days\\)/);
 assert.match(migration,/get_group_recent_activity_scoped\\('1', p_limit\\)/);
 assert.match(dashboard,/const courseId=window\\.KIMATSU_ACTIVE_COURSE==="2"\\?"2":"1"/);
 assert.match(dashboard,/sync\\.getOverview\\(courseId\\)/);
 assert.match(dashboard,/sync\\.getWeakPoints\\(10,courseId\\)/);
 assert.match(dashboard,/sync\\.getSubjectStats\\(courseId\\)/);
 assert.match(app,/courseId:session\\.courseId/);
});
