"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const source = fs.readFileSync(path.join(__dirname, "..", "avatar-dialogue-library.js"), "utf8");

function loadLibrary() {
  const window = {};
  vm.runInNewContext(source, { window, Math });
  return window.KIMATSUAvatarDialogueLibrary;
}

test("dialogue library exposes the Japanese source and all supported reaction categories", () => {
  const library = loadLibrary();
  assert.equal(library.sourceLocale, "ja");
  assert.deepEqual(Array.from(library.supportedLocales), ["fr", "en", "vi", "zh-CN", "zh-TW", "ko", "es", "it", "ne", "my", "be"]);
  assert.deepEqual(Array.from(library.supportedExpressions), ["happy", "sad", "angry", "cheering"]);
  for (const expression of library.supportedExpressions) {
    assert.equal(library.sourceLines[expression].length, 3, "Japanese source: " + expression);
    assert.ok(Object.isFrozen(library.sourceLines[expression]), "source lines must be immutable");
  }
});

test("every locale has exactly three distinct, non-empty lines for every Japanese source category", () => {
  const library = loadLibrary();
  for (const locale of library.supportedLocales) {
    for (const expression of library.supportedExpressions) {
      const lines = library.getLines(expression, locale);
      assert.equal(lines.length, library.sourceLines[expression].length, locale + " / " + expression + " line count");
      assert.ok(lines.every(line => typeof line === "string" && line.trim().length > 0), locale + " / " + expression + " contains an empty line");
      assert.equal(new Set(lines).size, lines.length, locale + " / " + expression + " contains duplicate variants");
    }
  }
});

test("locale fallback uses French and unknown expressions safely return no dialogue", () => {
  const library = loadLibrary();
  assert.deepEqual(Array.from(library.getLines("happy", "unsupported-locale")), Array.from(library.getLines("happy", "fr")));
  assert.deepEqual(Array.from(library.getLines("unknown-expression", "fr")), []);
  assert.equal(library.getRandom("unknown-expression", "fr"), "");
});

test("dialogue selection avoids repeating the same line twice in a row when alternatives exist", () => {
  const window = {};
  const stableMath = Object.create(Math);
  stableMath.random = () => 0;
  vm.runInNewContext(source, { window, Math: stableMath });
  const library = window.KIMATSUAvatarDialogueLibrary;
  const first = library.getRandom("happy", "fr");
  const second = library.getRandom("happy", "fr");
  assert.notEqual(first, second);
});

test("the global companion displays localized dialogue for reactions and celebration", () => {
  const manager = fs.readFileSync(path.join(__dirname, "..", "kimatsu-avatar-manager.js"), "utf8");
  assert.match(manager, /KIMATSUAvatarDialogueLibrary/);
  assert.match(manager, /showDialogue\(nextExpression === "neutral" \? "sad" : nextExpression, undefined, context\)/);
  assert.ok(manager.includes('showDialogue("cheering", detail.message)'));
  assert.ok(manager.includes('aria-live", "polite"'));
});

test("dialogue variants are selected according to the learning moment", () => {
  for (const [context, expectedIndex] of [["first-correct", 0], ["comeback", 1], ["streak", 2]]) {
    const library = loadLibrary();
    assert.equal(library.getRandom("happy", "fr", context), library.getLines("happy", "fr")[expectedIndex], context);
  }
  for (const [context, expectedIndex] of [["first-error", 0], ["skipped", 1], ["timeout", 2]]) {
    const library = loadLibrary();
    assert.equal(library.getRandom("sad", "fr", context), library.getLines("sad", "fr")[expectedIndex], context);
  }
});

test("contextual dialogue still avoids immediate repetition", () => {
  const library = loadLibrary();
  const first = library.getRandom("happy", "fr", "first-correct");
  const second = library.getRandom("happy", "fr", "first-correct");
  assert.notEqual(first, second);
});
