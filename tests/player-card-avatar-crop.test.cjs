const fs = require("node:fs");
const path = require("node:path");
const test = require("node:test");
const assert = require("node:assert/strict");

const root = path.resolve(__dirname, "..");
const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
const css = fs.readFileSync(path.join(root, "player-card-avatar-crop.css"), "utf8");

test("player-card avatar crop is loaded and scoped to the dashboard portrait", () => {
  assert.match(html, /player-card-avatar-crop\.css\?v=/);
  assert.match(css, /#screen-dashboard \.player-summary-card #dashboard-avatar/);
  assert.match(css, /overflow:\s*hidden/);
  assert.match(css, /transform:\s*scale\(1\.32\)/);
  assert.doesNotMatch(css, /#profile-avatar|#avatar-preview/);
});
