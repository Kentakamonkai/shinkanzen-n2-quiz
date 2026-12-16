"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const css = fs.readFileSync(path.join(__dirname, "..", "styles.css"), "utf8");

test("Tests subject buttons center their labels horizontally and vertically", () => {
  const cardRules = [...css.matchAll(/#screen-tests \.tests-card\s*\{([^}]*)\}/g)];
  const cardRule = cardRules.at(-1);
  const labelRule = css.match(/#screen-tests \.tests-card strong\s*\{([^}]*)\}/);
  assert.ok(cardRule, "Tests subject button rule exists");
  assert.ok(labelRule, "Tests subject label rule exists");
  assert.match(cardRule[1], /align-items\s*:\s*center/);
  assert.match(cardRule[1], /justify-content\s*:\s*center/);
  assert.match(cardRule[1], /text-align\s*:\s*center/);
  assert.match(labelRule[1], /text-align\s*:\s*center/);
  assert.match(labelRule[1], /width\s*:\s*100%/);
});
