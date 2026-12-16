"use strict";

const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { test } = require("node:test");

const root = path.resolve(__dirname, "..");
const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
const bridge = fs.readFileSync(path.join(root, "vocabulary-bridge.js"), "utf8");

test("vocabulary heading no longer repeats the subject or names the textbook", () => {
  assert.match(html, /id="vocabulary-kicker">語彙</);
  assert.match(html, /id="vocabulary-heading">語彙</);
  assert.doesNotMatch(html, /語彙\s*[·・]\s*新完全マスター/);
  assert.doesNotMatch(bridge, /語彙\s*[·・]\s*新完全マスター/);
  assert.match(bridge, /set\("vocabulary-kicker","語彙"\)/);
});

test("vocabulary week and day headings use Japanese labels in every interface language", () => {
  assert.match(bridge, /const dayLabel="第"\+d\+"日"/);
  assert.match(bridge, /const weekLabel="第"\+week\+"週"/);
});

test("vocabulary day buttons do not display per-day question totals", () => {
  assert.match(bridge, /<strong>\+"\+dayLabel\+"<\/strong><\/button>/);
  assert.doesNotMatch(bridge, /<small>\+"\+count\+" \+"\+u\.questions/);
});
