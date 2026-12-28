const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const root = path.join(__dirname, "..");
const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
const css = fs.readFileSync(path.join(root, "styles.css"), "utf8");
const worker = fs.readFileSync(path.join(root, "service-worker.js"), "utf8");

test("Dashboard Settings shortcut uses the supplied transparent artwork", () => {
  const start = html.indexOf('<button id="settings-open"');
  const end = html.indexOf("</button>", start);
  assert.ok(start >= 0 && end > start, "Settings button must exist");
  const button = html.slice(start, end + "</button>".length);
  assert.ok(button.includes('aria-label="Paramètres"'));
  assert.ok(button.includes('title="Paramètres"'));
  assert.ok(button.includes('src="assets/settings-button-transparent.png"'));
  assert.ok(!button.includes("<svg"), "old inline SVG must be removed");
});

test("Settings artwork has compact, aspect-ratio-safe sizing", () => {
  assert.ok(css.includes(".settings-icon-btn .settings-button-art"));
  assert.ok(css.includes("width:54px;height:54px;object-fit:contain"));
  assert.match(css, /\.settings-icon-btn \.settings-button-art\{[^}]*pointer-events:none/);
  assert.match(css, /#settings-open,\s*#settings-open:hover\{background:transparent;border:0;box-shadow:none\}/);
});

test("PWA precaches the Settings artwork and refreshes its cache version", () => {
  assert.ok(Number(worker.match(/akamonkai-study-pwa-v([0-9]+)/)?.[1] || 0) >= 70);
  assert.ok(worker.includes('"./assets/settings-button-transparent.png"'));
});
