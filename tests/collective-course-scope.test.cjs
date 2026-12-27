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
const admin=fs.readFileSync(path.join(root,"admin.js"),"utf8");

test("collective storage has a course dimension and all legacy rows are assigned to 中級1",()=>{
 for(const table of ["group_answer_events","group_question_stats","group_session_completions","group_canonical_question_stats"]){
  assert.ok(migration.includes("alter table public."+table+"\n  add column course_id text not null default '1'"),table+" must receive an explicit legacy course");
 }
 for(const key of [
  "primary key (user_id, session_id, question_key, course_id)",
  "primary key (course_id, subject_id, question_key)",
  "primary key (user_id, session_id, course_id)",
  "primary key (course_id, subject_id, canonical_question_id)"
 ]) assert.ok(migration.includes(key),key+" must isolate rows");
});

test("course-scoped write RPCs validate course IDs and include course in idempotency keys",()=>{
 assert.ok(migration.includes("record_group_answer_scoped("));
 assert.ok(migration.includes("record_group_session_scoped("));
 assert.ok(migration.includes("p_course_id not in ('1','2')"));
 assert.ok(migration.includes("on conflict (user_id, session_id, question_key, course_id) do nothing"));
 assert.ok(migration.includes("on conflict (user_id, session_id, course_id) do nothing"));
 assert.ok(sync.includes('"record_group_answer_scoped"'));
 assert.ok(sync.includes('"record_group_session_scoped"'));
 assert.ok(sync.includes('p_course_id: String(quizState.courseId) === "2" ? "2" : "1"'));
 assert.ok(sync.includes('Object.assign({ p_course_id: "1" }, task.args || {})'));
 assert.ok(sync.includes('if (task.type === "answer" && !Object.prototype.hasOwnProperty.call(args, "p_canonical_question_id")) args.p_canonical_question_id = null;'));
});

test("every collective read surface filters by course and legacy RPCs stay on course 1",()=>{
 for(const name of ["get_group_overview_scoped","get_group_weak_points_scoped","get_group_subject_stats_scoped","get_group_daily_stats_scoped","get_group_recent_activity_scoped","get_group_canonical_weak_points_scoped"]) assert.ok(migration.includes(name));
 assert.ok(migration.includes("get_admin_player_stats_scoped"));
 for(const legacy of [
  "get_group_overview_scoped('1')",
  "get_group_weak_points_scoped('1', p_limit)",
  "get_group_daily_stats_scoped('1', p_days)",
  "get_group_recent_activity_scoped('1', p_limit)"
 ]) assert.ok(migration.includes(legacy),legacy+" must remain course 1");
 assert.ok(dashboard.includes('const courseId=window.KIMATSU_ACTIVE_COURSE==="2"?"2":"1"'));
 assert.ok(dashboard.includes("sync.getOverview(courseId)"));
 assert.ok(dashboard.includes("sync.getWeakPoints(10,courseId)"));
 assert.ok(dashboard.includes("sync.getSubjectStats(courseId)"));
 assert.ok(app.includes("courseId:session.courseId"));
 assert.ok(admin.includes('const courseId=window.KIMATSU_ACTIVE_COURSE==="2"?"2":"1"'));
 assert.ok(admin.includes('api.getPlayerStats("0705",courseId)'));
});
