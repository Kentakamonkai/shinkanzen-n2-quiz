"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const source = fs.readFileSync(path.join(__dirname, "..", "avatar-dialogue-library.js"), "utf8");

test("dialogue library exposes all eleven supported locales and four reaction categories", () => {
  const window = {};
  vm.runInNewContext(source, { window, Math });
  const library = window.KIMATSUAvatarDialogueLibrary;
  assert.equal(library.sourceLocale, "ja");
  assert.deepEqual(Array.from(library.supportedLocales), ["fr", "en", "vi", "zh-CN", "zh-TW", "ko", "es", "it", "ne", "my", "be"]);
  for (const locale of library.supportedLocales) {
    for (const expression of ["happy", "sad", "angry", "cheering"]) {
      const line = library.getRandom(expression, locale);
      assert.equal(typeof line, "string");
      assert.ok(line.length > 0, locale + " / " + expression);
    }
  }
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
  assert.match(manager, /showDialogue\(nextExpression\)/);
  assert.match(manager, /showDialogue\("cheering", detail\.message\)/);
  assert.match(manager, /aria-live", "polite"/);
});
