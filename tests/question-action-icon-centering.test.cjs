const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const css = fs.readFileSync(path.join(__dirname, "..", "styles.css"), "utf8");

test("question action icons are positioned from the exact center of their button", () => {
  const rules = css.slice(css.lastIndexOf("/* Hard-center question action icons"));
  for (const selector of [".question-list-add-btn::before", ".question-report-btn::before"]) {
    const escaped = selector.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const match = rules.match(new RegExp(escaped + "\\s*\\{([^}]*)\\}"));
    assert.ok(match, selector + " rule exists");
    assert.match(match[1], /position:\s*absolute\s*!important/);
    assert.match(match[1], /top:\s*50%\s*!important/);
    assert.match(match[1], /left:\s*50%\s*!important/);
    assert.match(match[1], /translate\(-50%,-50%\)\s*!important/);
  }
});
