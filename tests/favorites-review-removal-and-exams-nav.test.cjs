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
  assert.ok(!lists.includes("reviewSession"));
  assert.ok(!css.includes(".favorites-review-btn"));
});

test("mobile navigation exposes the existing localized Exams screen", () => {
  const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
  const app = fs.readFileSync(path.join(root, "app.js"), "utf8");
  const onboarding = fs.readFileSync(path.join(root, "onboarding.js"), "utf8");
  assert.match(html, /<button data-screen="tests"[^>]*>[\s\S]*?data-home-revision="testsTitle"/);
  assert.ok(html.includes('id="screen-tests"'));
  const nav = html.match(/<nav id="mobile-nav"[\s\S]*?<\/nav>/)?.[0] || "";
  assert.deepEqual([...nav.matchAll(/data-screen="([^"]+)"/g)].map(match => match[1]), ["progress", "tests", "mistakes", "profile"]);
  assert.doesNotMatch(nav, /data-screen="dashboard"|data-screen="sessions"/);
  assert.match(nav, /<small id="mobile-nav-progress-label">Stats<\/small>/);
  assert.match(nav, /<small id="mobile-nav-mistakes-label" data-mistake-nav>Erreurs<\/small>/);
  assert.match(onboarding, /const navLabels=\{progress:d\.nav\?\.\[2\],mistakes:d\.nav\?\.\[3\],profile:d\.nav\?\.\[4\]\}/);
  assert.match(onboarding, /button\.dataset\.screen==="tests"\?testsLabel:navLabels\[button\.dataset\.screen\]/);
  assert.doesNotMatch(onboarding, /querySelectorAll\("#mobile-nav button small"\)/);
  assert.ok(app.includes('"tests","agenda"].includes(name)'));
  assert.ok(app.includes('button.dataset.screen'));
});
