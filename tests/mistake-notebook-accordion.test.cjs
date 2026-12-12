"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const root = path.join(__dirname, "..");
const app = fs.readFileSync(path.join(root, "app.js"), "utf8");
const css = fs.readFileSync(path.join(root, "styles.css"), "utf8");
const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
const worker = fs.readFileSync(path.join(root, "service-worker.js"), "utf8");

test("mistake notebook defaults to compact closed accordions", () => {
  const start = app.indexOf("function renderMistakeNotebook(");
  const end = app.indexOf("const PROGRESS_COPY", start);
  assert.ok(start >= 0 && end > start, "mistake notebook renderer should exist");
  const renderer = app.slice(start, end);
  assert.match(renderer, /<details class="mistake-notebook-accordion"/);
  assert.match(renderer, /<summary class="mistake-notebook-summary"/);
  assert.doesNotMatch(renderer, /<details[^>]*\bopen\b/);
  assert.match(renderer, /escapeHtml\(item\.title\)/);
  assert.match(renderer, /escapeHtml\(category\)/);
  assert.match(renderer, /escapeHtml\(typeLabel\)/);
  assert.match(renderer, /item\.count\+'× '/);
});

test("expanded mistake entries include the explanation and every recorded occurrence", () => {
  const start = app.indexOf("function renderMistakeNotebook(");
  const end = app.indexOf("const PROGRESS_COPY", start);
  const renderer = app.slice(start, end);
  assert.match(renderer, /item\.detail/);
  assert.match(renderer, /occurrences\.map\(/);
  assert.match(renderer, /occurrence\.sentence/);
  assert.match(renderer, /occurrence\.wrong/);
  assert.match(renderer, /occurrence\.correct/);
  assert.match(renderer, /occurrence\.date/);
});

test("compact mistake accordions have responsive and night-theme styling", () => {
  for (const selector of [
    ".mistake-notebook-accordion",
    ".mistake-notebook-summary",
    ".mistake-notebook-summary-meta",
    ".mistake-notebook-expanded",
    ".mistake-notebook-history",
    "body[data-theme=\"night\"] .mistake-notebook-accordion",
    "body[data-theme=\"night\"] .mistake-notebook-error"
  ]) assert.ok(css.includes(selector), "missing style: " + selector);
  assert.match(css, /@media\(max-width:580px\)[\s\S]*?\.mistake-notebook-summary/);
});

test("app asset version and offline cache are refreshed", () => {
  const version = html.match(/<meta name="app-version" content="([^"]+)"/)?.[1];
  assert.equal(version, "20261213-sessions-folder-play3");
  assert.ok(html.includes("styles.css?v=" + version));
  assert.ok(html.includes("app.js?v=" + version));
  assert.match(worker, /const CACHE_NAME = "akamonkai-study-pwa-v59"/);
});

test("saved sessions use the file-play icon and bottom navigation keeps grayscale detail", () => {
  assert.ok(html.includes('id="dashboard-sessions-btn"'));
  assert.ok(html.includes('data-screen="sessions"'));
  assert.equal(html.split("assets/icons/sessions-folder-play.svg").length - 1, 2);
  assert.match(styles, /\.player-shortcut-sessions \.player-shortcut-icon img\{[\s\S]*?filter:grayscale\(1\)/);
  assert.match(styles, /\.mobile-nav \.mobile-nav-icon,[\s\S]*?filter:grayscale\(1\)[^;]*!important/);
  assert.ok(css.includes("filter:grayscale(1) brightness(.9) contrast(.95)"));
  assert.ok(worker.includes('"./assets/icons/sessions-folder-play.svg"'));
});
