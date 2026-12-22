"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const root = path.join(__dirname, "..");

test("favorites page keeps search, collections and saved-question actions without the broken review flow", () => {
  const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
  const lists = fs.readFileSync(path.join(root, "question-lists.js"), "utf8");
  const css = fs.readFileSync(path.join(root, "favorites.css"), "utf8");
  assert.ok(html.includes('id="question-list-create-form"'));
  assert.ok(html.includes('id="favorites-search"'));
  assert.ok(html.includes('id="favorites-subject-filter"'));
  assert.ok(html.includes('id="question-list-entries"'));
  assert.ok(!html.includes('id="favorites-review-btn"'));
  assert.ok(!lists.includes("startFavoritesReview"));
  assert.ok(!lists.includes("reviewAll"));
  assert.ok(!lists.includes("reviewCollection"));
  assert.ok(!css.includes(".favorites-review-btn"));
});

test("mobile navigation exposes the existing localized exam agenda screen", () => {
  const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
  const app = fs.readFileSync(path.join(root, "app.js"), "utf8");
  assert.match(html, /<button data-screen="agenda"[^>]*>[\s\S]*?data-home-revision="agendaTitle"/);
  assert.ok(html.includes('id="screen-agenda"'));
  assert.ok(html.includes('id="exam-calendar"') === false);
  assert.ok(app.includes('"agenda"].includes(name)'));
  assert.ok(app.includes('button.dataset.screen')));
});
