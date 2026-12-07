const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const source = fs.readFileSync(path.join(__dirname, "..", "study-companion.js"), "utf8");

test("study companion is only visible on the dashboard", () => {
  assert.match(source, /const onDashboard=\$\("screen-dashboard"\)\?\.classList\.contains\("active"\)===true/);
  assert.match(source, /host\.style\.display=onDashboard\?"":"none"/);
  assert.match(source, /new MutationObserver\(syncVisibility\)\.observe\(document\.body/);
});

test("leaving the dashboard closes any open companion offer", () => {
  assert.match(source, /if\(!onDashboard && \$\("study-companion-modal"\) && !\$\("study-companion-modal"\)\.hidden\)closeOffer\(\)/);
});
