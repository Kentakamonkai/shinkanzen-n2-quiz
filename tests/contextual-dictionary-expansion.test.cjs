const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const root = path.resolve(__dirname, "..");
const dataSource = fs.readFileSync(path.join(root, "contextual-dictionary-data.js"), "utf8");
const styleSource = fs.readFileSync(path.join(root, "styles.css"), "utf8");
const htmlSource = fs.readFileSync(path.join(root, "index.html"), "utf8");

test("contextual dictionary includes expanded N2 and N3 vocabulary", () => {
  for (const term of [
    "影響", "契機", "原因", "結果", "判断", "条件", "維持", "適切",
    "地方", "呼び方", "本物", "大勢", "ごちそう", "残念", "紅葉",
    "遠慮", "製品", "反面", "技術", "運転免許", "梅雨", "興味",
    "申し込み", "習慣", "地域", "実力", "全国的", "ほめ言葉"
  ]) {
    assert.ok(dataSource.includes('"term":"' + term + '"'), term + " dictionary entry");
  }
  assert.match(dataSource, /"total_entries":76/);
});

test("contextual dictionary underline sits closer to the text", () => {
  assert.match(styleSource, /\.context-dictionary-word\{[^}]*text-decoration:underline dotted[^}]*text-underline-offset:\.1em/);
  assert.match(htmlSource, /contextual-dictionary-data\.js\?v=20261207-dictionary-expansion1/);
  assert.match(htmlSource, /contextual-dictionary\.js\?v=20261207-dictionary-expansion1/);
});
