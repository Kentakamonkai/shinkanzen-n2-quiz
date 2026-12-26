const fs = require("node:fs");
const path = require("node:path");
const test = require("node:test");
const assert = require("node:assert/strict");

const root = path.resolve(__dirname, "..");
const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
const css = fs.readFileSync(path.join(root, "player-card-avatar-crop.css"), "utf8");

test("player-card avatar crop is loaded and scoped to the dashboard portrait", () => {
  assert.match(html, /player-card-avatar-crop\.css\?v=/);
  assert.match(css, /:is\\(#screen-dashboard, #screen-dashboard-chuukyu2\\) \\.player-summary-card :is\\(#dashboard-avatar, #chuukyu2-dashboard-avatar\\)/);
  assert.match(css, /overflow:\s*hidden/);
  assert.match(css, /transform:\s*scale\(1\.32\)/);
  assert.doesNotMatch(css, /#profile-avatar|#avatar-preview/);
});

test("pinned achievement is rendered in the top-right of the player card, not on either avatar", () => {
  const app = fs.readFileSync(path.join(root, "app.js"), "utf8");
  const polish = fs.readFileSync(path.join(root, "player-card-polish.css"), "utf8");
  assert.match(html, /id="dashboard-badge-pin" class="player-card-badge-pin"/);
  assert.match(app, /const badgePin=\$\("dashboard-badge-pin"\)/);
  assert.doesNotMatch(app, /class="avatar-badge-pin"/);
  assert.match(polish, /\.player-card-badge-pin[\s\S]*top:10px;right:12px/);
});

test("home navigation icon is white on black and player shortcuts are centered", () => {
  const polish = fs.readFileSync(path.join(root, "player-card-polish.css"), "utf8");
  assert.match(polish, /#mobile-nav\{background:#050505/);
  assert.match(polish, /filter:brightness\(0\) invert\(1\)/);
  assert.match(polish, /\.player-card-actions \.profile-detail-btn[\s\S]*justify-content:center/);
});
