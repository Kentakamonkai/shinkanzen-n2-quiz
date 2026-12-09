"use strict";
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const { test } = require("node:test");

const root = path.resolve(__dirname, "..");
const source = fs.readFileSync(path.join(root, "collective-sync.js"), "utf8");
const migration = fs.readFileSync(path.join(root, "supabase/migrations/20261209080627_collective_canonical_question_ids.sql"), "utf8");
function loadTestApi() {
  const window = { location: { search: "" } };
  vm.runInNewContext(source, { window, navigator: { webdriver: true }, URLSearchParams, console });
  return window.collectiveSync;
}

test("canonical IDs are accepted as bounded metadata without changing legacy question keys", () => {
  const api = loadTestApi();
  const question = { id: "legacy-question-1", _sourceSubject: "n3-grammar", _canonicalQuestionId: "n3-1-new-01" };
  assert.equal(api.canonicalQuestionId(question), "n3-1-new-01");
  assert.equal(api.questionKey(question, "n3-grammar"), "n3-grammar:legacy-question-1");
  assert.equal(api.canonicalQuestionId({ canonicalId: "theme-vocabulary-ch1-abcd" }), "theme-vocabulary-ch1-abcd");
});

test("missing or malformed canonical IDs fall back to legacy sync identity", () => {
  const api = loadTestApi();
  for (const value of ["", "   ", "x".repeat(161), "bad\nvalue", "bad/id"]) {
    assert.equal(api.canonicalQuestionId({ _canonicalQuestionId: value }), null);
  }
  const legacy = { id: "legacy-theme", _sourceSubject: "theme-betsu-kanji", term: "漢字", group: "A" };
  assert.equal(api.canonicalQuestionId(legacy), null);
  assert.equal(api.questionKey(legacy, "theme-betsu-kanji"), "theme-betsu-kanji:漢字:A");
});

test("collective RPC sends canonical metadata while retaining the legacy idempotency key", () => {
  assert.match(source, /p_question_key: questionKey\(question, quizState\.subjectId\)/);
  assert.match(source, /p_canonical_question_id: canonicalQuestionId\(question\)/);
  assert.match(migration, /add column canonical_question_id text/);
  assert.match(migration, /group_canonical_question_stats/);
  assert.match(migration, /on conflict \(user_id, session_id, question_key\) do nothing/);
  assert.match(migration, /-- Keep the exact four-argument RPC[\s\S]*?p_is_correct boolean\s*\)\s*returns boolean/);
  assert.match(migration, /p_is_correct boolean,\s*p_canonical_question_id text\s*\)\s*returns boolean/);
  assert.match(migration, /get_group_canonical_weak_points/);
});

test("source consumers retain canonical IDs in the objects sent to collective sync", () => {
  const app = fs.readFileSync(path.join(root, "app.js"), "utf8");
  const kanjiStudy = fs.readFileSync(path.join(root, "kanji-study.js"), "utf8");
  const theme = fs.readFileSync(path.join(root, "theme-betsu.js"), "utf8");
  const vocabulary = fs.readFileSync(path.join(root, "vocabulary-bridge.js"), "utf8");
  assert.match(kanjiStudy, /window\.KOTOBA_KANJI_STUDY_ADAPTER=kanjiCanonicalAdapter/);
  assert.match(app, /KOTOBA_KANJI_STUDY_ADAPTER\?\.resolve\(base\)/);
  assert.match(theme, /_canonicalQuestionId:q\._canonicalQuestionId\|\|q\.canonicalId\|\|null/);
  assert.match(vocabulary, /question\._canonicalQuestionId=record\.id/);
  assert.match(app, /async function startSelectedMode\(mode\)/);
  assert.match(app, /createRandomAllAdapter\(result\.index,result\.banks\)/);
  assert.match(app, /_bossMixed:true/);
});
