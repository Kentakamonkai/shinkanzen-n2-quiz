const fs = require("node:fs");
const path = require("node:path");
const test = require("node:test");
const assert = require("node:assert/strict");

const root = path.resolve(__dirname, "..");
const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
const css = fs.readFileSync(path.join(root, "player-card-avatar-crop.css"), "utf8");

test("player-card avatar crop is loaded and scoped to the dashboard portrait", () => {
  assert.match(html, /player-card-avatar-crop\.css\?v=/);
  assert.match(css, /:is\(#screen-dashboard, #screen-dashboard-chuukyu2\) \.player-summary-card :is\(#dashboard-avatar, #chuukyu2-dashboard-avatar\)/);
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

test("bottom navigation keeps its white marble finish and player shortcuts are centered", () => {
  const polish = fs.readFileSync(path.join(root, "player-card-polish.css"), "utf8");
  const styles = fs.readFileSync(path.join(root, "styles.css"), "utf8");
  assert.match(styles, /\.mobile-nav\.visible\s*\{[\s\S]*?background-image:[\s\S]*?linear-gradient\(145deg,#fff 0%,#f0f1ef 48%,#fdfdfc 100%\)/);
  assert.doesNotMatch(polish, /#mobile-nav\{background:#050505/);
  assert.match(polish, /\.player-card-actions \.profile-detail-btn[\s\S]*justify-content:center/);
});

test("player-card portrait stays circular while shortcut icons use the original main icon artwork", () => {
  const avatar = fs.readFileSync(path.join(root, "player-card-avatar-crop.css"), "utf8");
  const buttons = fs.readFileSync(path.join(root, "dashboard-button-materials.css"), "utf8");
  assert.match(avatar, /border-radius:50%/);
  assert.match(avatar, /border:3px solid #c5a96c/);
  assert.match(buttons, /\.player-shortcut-icon[\s\S]*background-image:url\("\.\/assets\/main-icons-transparent\.png"\)/);
  assert.match(buttons, /\.player-shortcut-icon[\s\S]*background-size:240px 135px/);
  assert.match(buttons, /\.player-shortcut-icon[\s\S]*border-radius:0/);
  assert.match(buttons, /\.player-shortcut-icon>img[\s\S]*display:none/);
});

test("中級2 mirrors late avatar rendering into its own player medallion", () => {
  const course = fs.readFileSync(path.join(root, "course-structure.js"), "utf8");
  assert.match(course, /new MutationObserver\(\(\) => \{/);
  assert.match(course, /#chuukyu2-dashboard-avatar/);
  assert.match(course, /avatarObserver\.observe\(sourceAvatar/);
  assert.match(course, /targetAvatar\.innerHTML !== sourceAvatar\.innerHTML/);
});
