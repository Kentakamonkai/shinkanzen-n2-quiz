const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const root = path.join(__dirname, "..");
const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
const css = fs.readFileSync(path.join(root, "styles.css"), "utf8");
const worker = fs.readFileSync(path.join(root, "service-worker.js"), "utf8");

test("Dashboard Settings shortcut uses the supplied transparent artwork", () => {
  const button = html.match(/<button id="settings-open"[\\s\\S]*?<\\/button>/)?.[0] || "";
  assert.match(button, /aria-label="Paramètres"/);
  assert.match(button, /title="Paramètres"/);
  assert.match(button, /<img class="settings-button-art" src="assets\\/Bouton Paramètres \\(transparent\\)\\.png" alt="">/);
  assert.doesNotMatch(button, /<svg/);
});

test("Settings artwork remains legible at desktop and compact mobile sizes", () => {
  assert.match(css, /\\.settings-icon-btn \\.settings-button-art\\{[^}]*width:32px;[^}]*height:32px;[^}]*object-fit:contain/);
});

test("PWA precaches the Settings artwork and refreshes its cache version", () => {
  assert.match(worker, /akamonkai-study-pwa-v68/);
  assert.match(worker, /\\.\\/assets\\/Bouton Paramètres \\(transparent\\)\\.png/);
});
