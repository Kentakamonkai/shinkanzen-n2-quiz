"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const css = fs.readFileSync(path.join(__dirname, "..", "styles.css"), "utf8");

test("Tests subject buttons center their premium typographic titles", () => {
  const premium = css.slice(css.lastIndexOf("/* Premium typographic subject cards"));
  const cardRule = premium.match(/#screen-tests \.tests-card\s*\{([^}]*)\}/);
  const labelRule = premium.match(/#screen-tests \.tests-card \.tests-card-title\s*\{([^}]*)\}/);
  assert.ok(cardRule, "Premium Tests subject button rule exists");
  assert.ok(labelRule, "Premium Tests subject title rule exists");
  assert.match(cardRule[1], /align-items\s*:\s*center\s*!important/);
  assert.match(cardRule[1], /justify-content\s*:\s*center\s*!important/);
  assert.match(cardRule[1], /text-align\s*:\s*center\s*!important/);
  assert.match(labelRule[1], /text-align\s*:\s*center/);
  assert.match(labelRule[1], /align-items\s*:\s*center/);
});
