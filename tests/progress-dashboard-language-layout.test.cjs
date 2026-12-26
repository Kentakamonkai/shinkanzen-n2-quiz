"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const root = path.resolve(__dirname, "..");
const dashboard = fs.readFileSync(path.join(root, "progress-dashboard.js"), "utf8");
const css = fs.readFileSync(path.join(root, "styles.css"), "utf8");
const html = fs.readFileSync(path.join(root, "index.html"), "utf8");

test("statistics use the live application language before any persisted fallback", () => {
  const start = dashboard.indexOf("const currentLanguage=");
  const end = dashboard.indexOf("\n", start);
  const resolver = dashboard.slice(start, end);
  assert.ok(start >= 0, "currentLanguage resolver exists");
  assert.match(resolver, /window\.getAppLanguage\?\.\(\)/);
  assert.match(resolver, /if\(live&&COPY\[live\]\)return live/);
  assert.match(resolver, /if\(state\.lang&&COPY\[state\.lang\]\)return state\.lang/);
  assert.ok(resolver.indexOf("window.getAppLanguage") < resolver.indexOf("localStorage.getItem"));
});

test("mini-game title artwork overlaps the arcade panel by the requested 40 percent", () => {
  assert.match(html, /class="arcade-heading-art"[^>]+src="assets\/mini-game-button-transparent\.png"/);
  assert.match(css, /:is\\(#screen-dashboard, #screen-dashboard-chuukyu2\\) \\.arcade-zone\\{overflow:visible\\}/););
  assert.match(css, /:is\\(#screen-dashboard, #screen-dashboard-chuukyu2\\) \\.arcade-heading-art\\{margin-top:-80px/););
  assert.match(css, /@media\\(max-width:560px\\)\\{:is\\(#screen-dashboard, #screen-dashboard-chuukyu2\\) \\.arcade-heading-art\\{margin-top:-60px/););
});

test("question action glyphs are centered in the full button cell", () => {
  assert.match(css, /\.question-list-add-btn::before,[\s\S]*?\.question-report-btn::before\{display:grid;width:100%;height:100%;place-items:center/);
});
