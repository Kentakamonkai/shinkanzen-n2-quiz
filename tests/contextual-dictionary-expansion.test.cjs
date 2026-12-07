const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const root = path.resolve(__dirname, "..");
const dataSource = fs.readFileSync(path.join(root, "contextual-dictionary-data.js"), "utf8");
const styleSource = fs.readFileSync(path.join(root, "styles.css"), "utf8");
const htmlSource = fs.readFileSync(path.join(root, "index.html"), "utf8");

test("contextual dictionary includes the expanded abstract vocabulary", () => {
  for (const term of ["影響", "契機", "原因", "結果", "判断", "条件", "維持", "適切"]) {
    assert.ok(dataSource.includes('"term":"' + term + '"'), term + " dictionary entry");
  }
  assert.match(dataSource, /"total_entries":56/);
});

test("contextual dictionary underline sits closer to the text", () => {
  assert.match(styleSource, /\.context-dictionary-word\{[^}]*text-decoration:underline dotted[^}]*text-underline-offset:\.1em/);
  assert.match(htmlSource, /contextual-dictionary-data\.js\?v=20261207-dictionary-expansion1/);
  assert.match(htmlSource, /contextual-dictionary\.js\?v=20261207-dictionary-expansion1/);
});
