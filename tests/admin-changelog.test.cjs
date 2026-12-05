"use strict";

const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const { test } = require("node:test");

const source = fs.readFileSync(path.join(__dirname, "..", "admin-changelog.js"), "utf8");
const window = {};
vm.runInNewContext(source, { window });
const entries = window.ADMIN_CHANGELOG;

test("release notes are concise editorial entries, not workflow or PR records", () => {
  assert.equal(entries.length, 22);
  for (const entry of entries) {
    assert.deepEqual(Object.keys(entry).sort(), ["date", "summary", "title"]);
    assert.match(entry.date, /^2026-(11|12)-\d{2}$/);
    assert.ok(!Number.isNaN(Date.parse(entry.date)));
    assert.ok(entry.title.trim());
    assert.ok(entry.summary.trim());
    assert.doesNotMatch(entry.title + " " + entry.summary, /workflow|pull request|github\.com/i);
  }
});

test("release note titles are unique and ordered by date", () => {
  const titles = entries.map((entry) => entry.title);
  assert.equal(new Set(titles).size, entries.length);
  for (let i = 1; i < entries.length; i++) {
    assert.ok(entries[i].date >= entries[i - 1].date, "Dates must be chronological");
  }
});
