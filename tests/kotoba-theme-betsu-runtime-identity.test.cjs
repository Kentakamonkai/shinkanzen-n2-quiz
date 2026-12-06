"use strict";
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const { test } = require("node:test");
const root = path.resolve(__dirname, "..");
const read = name => fs.readFileSync(path.join(root, name), "utf8");

function extractFunction(source, name) {
  const start = source.indexOf("function " + name + "(");
  assert.notEqual(start, -1, "missing function " + name);
  const open = source.indexOf("{", start);
  let depth = 0, quote = null, escaped = false;
  for (let i = open; i < source.length; i++) {
    const c = source[i];
    if (quote) {
      if (escaped) escaped = false;
      else if (c === "\\") escaped = true;
      else if (c === quote) quote = null;
      continue;
    }
    if (c === '"' || c === "'" || c === "`") { quote = c; continue; }
    if (c === "{") depth++;
    else if (c === "}" && --depth === 0) return source.slice(start, i + 1);
  }
  throw new Error("cannot extract " + name);
}

test("テーマ別 runtime keeps all 88 kanji questions and separates the four A/B collisions", () => {
  const window = {};
  vm.runInNewContext(read("theme-betsu-data.js"), { window });
  const source = window.THEME_BETSU_DATA.kanji.map(row => ({
    type: "text", prompt: row[1], answer: row[2], label: "", group: row[3], chapter: row[0]
  }));
  assert.equal(source.length, 88);

  const runtime = vm.createContext({});
  const theme = read("theme-betsu.js");
  vm.runInContext(
    extractFunction(theme, "themeQuestionHash") + "\n" +
    extractFunction(theme, "buildThemeQuestionPool"),
    runtime
  );
  const pool = runtime.buildThemeQuestionPool(source, "kanji");
  assert.equal(pool.length, 88);
  assert.equal(new Set(pool.map(q => q.id)).size, 88);

  const expected = [
    [2, "宣伝", "せんでん"],
    [2, "景色", "けしき"],
    [4, "小判", "こばん"],
    [5, "様子", "ようす"]
  ];
  for (const [chapter, prompt, answer] of expected) {
    const pair = pool.filter(q => q.chapter === chapter && q.prompt === prompt && q.answer === answer);
    assert.deepEqual(Array.from(pair, q => q.group).sort(), ["A", "B"]);
    assert.notEqual(pair[0].id, pair[1].id);
    const b = pair.find(q => q.group === "B");
    const legacy = runtime.themeQuestionHash(b, "kanji");
    assert.equal(b.id, legacy, "B retains its historical session ID");
  }

  const oldIds = source.map(q => runtime.themeQuestionHash(q, "kanji"));
  const counts = new Map();
  oldIds.forEach(id => counts.set(id, (counts.get(id) || 0) + 1));
  for (let i = 0; i < source.length; i++) {
    if (counts.get(oldIds[i]) === 1) assert.equal(pool[i].id, oldIds[i], source[i].prompt);
  }
});

test("collective question keys distinguish theme-betsu kanji groups A and B", () => {
  const source = read("collective-sync.js");
  const runtime = vm.createContext({});
  vm.runInContext(extractFunction(source, "questionKey"), runtime);
  const a = {_sourceSubject: "theme-betsu-kanji", prompt: "宣伝", kanji: "宣伝", group: "A"};
  const b = {_sourceSubject: "theme-betsu-kanji", prompt: "宣伝", kanji: "宣伝", group: "B"};
  assert.notEqual(runtime.questionKey(a, "theme-betsu-kanji"), runtime.questionKey(b, "theme-betsu-kanji"));
  assert.match(runtime.questionKey(a, "theme-betsu-kanji"), /宣伝:A$/);
  assert.match(runtime.questionKey(b, "theme-betsu-kanji"), /宣伝:B$/);
});
