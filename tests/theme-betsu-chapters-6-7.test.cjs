"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");
const root = require("node:path").resolve(__dirname, "..");
function load() {
  const window = {};
  vm.runInNewContext(fs.readFileSync(root + "/theme-betsu-data.js", "utf8"), {window});
  vm.runInNewContext(fs.readFileSync(root + "/theme-betsu-chapters-6-7.js", "utf8"), {window});
  return window;
}
test("テーマ別 chapters 6–7 provide complete source inventories", () => {
  const w = load(), d = w.THEME_BETSU_DATA;
  assert.equal(d.vocabulary.filter(x => x[0] === 6).length, 32);
  assert.equal(d.vocabulary.filter(x => x[0] === 7).length, 38);
  assert.equal(d.grammar.filter(x => x[0] === 6).length, 5);
  assert.equal(d.grammar.filter(x => x[0] === 7).length, 5);
  assert.equal(d.kanji.filter(x => x[0] === 6).length, 18);
  assert.equal(d.kanji.filter(x => x[0] === 7).length, 23);
});
test("every new vocabulary item has one Japanese gap sentence", () => {
  const w = load(), d = w.THEME_BETSU_DATA, s = w.THEME_BETSU_CHAPTERS_6_7.usageSentences;
  for (const [chapter, term] of d.vocabulary.filter(x => x[0] >= 6)) {
    assert.equal(typeof s[term], "string", "missing prompt: " + term);
    assert.equal((s[term].match(/（　）/g) || []).length, 1, "prompt must contain one gap: " + term);
  }
});
test("every grammar example has a matching unique gap target", () => {
  const w = load(), d = w.THEME_BETSU_DATA, targets = w.THEME_BETSU_CHAPTERS_6_7.gapTargets;
  for (const [chapter, name, , , examples] of d.grammar.filter(x => x[0] >= 6)) {
    assert.equal(targets[name].length, examples.length, "target count mismatch: " + name);
    for (const [i, target] of targets[name].entries()) {
      assert.ok(examples[i].includes(target), "target not present in example: " + name + " #" + (i+1));
    }
  }
});
test("new kanji readings are non-empty and retain the textbook A/B groups", () => {
  const w = load();
  for (const [, word, reading, group] of w.THEME_BETSU_DATA.kanji.filter(x => x[0] >= 6)) {
    assert.ok(word && reading);
    assert.ok(group === "A" || group === "B");
  }
});
