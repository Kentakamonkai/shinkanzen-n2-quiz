"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const { shouldIncludeAccuracyTrendSession } = require("../scripts/progress-chart-utils.js");

test("excludes a session with at most nine answers and no correct answers", () => {
  for (const answered of [1, 2, 5, 9]) {
    assert.equal(shouldIncludeAccuracyTrendSession({ answered, score: 0 }), false);
  }
});

test("keeps a session with ten or more answers even when none are correct", () => {
  assert.equal(shouldIncludeAccuracyTrendSession({ answered: 10, score: 0 }), true);
  assert.equal(shouldIncludeAccuracyTrendSession({ answered: 25, score: 0 }), true);
});

test("keeps short sessions when at least one answer is correct", () => {
  assert.equal(shouldIncludeAccuracyTrendSession({ answered: 9, score: 1 }), true);
  assert.equal(shouldIncludeAccuracyTrendSession({ answered: 1, score: 1 }), true);
});
