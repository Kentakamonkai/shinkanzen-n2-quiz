const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const root = path.join(__dirname, "..");
test("night palette overrides shared surfaces and controls", () => {
  const css = fs.readFileSync(path.join(root, "styles.css"), "utf8");
  assert.match(css, /body\[data-theme="night"\]\s*\{[^}]*color-scheme:\s*dark/s);
  for (const selector of [".question-card", ".option-btn", ".settings-card", ".kanji-panel", "textarea", "input::placeholder", ".topbar .brand strong", ".topbar .brand small", ".question-actions .assist-btn", ".question-list-entry", ".question-list-active-header", ".progress-kpis article", ".progress-panel", ".save-error-item", ".sessions-category-card", ".sessions-flat-item", ".progress-stat-line", ".mistake-notebook-overview", ".mistake-notebook-toolbar", ".mistake-notebook-filters", ".mistake-notebook-card", ".mistake-notebook-form", ".mistake-notebook-example", ".mistake-notebook-answers", ".progress-chart-panel", "#sessions-list > *"]) {
    assert.ok(css.includes(selector), "night theme should style " + selector);
  }
  assert.match(css, /body\[data-theme="night"\] \.option-btn\.correct/);
  assert.match(css, /body\[data-theme="night"\] \.option-btn\.incorrect/);
  assert.match(css, /body\[data-theme="night"\] \.topbar \.brand strong[^}]*color:[^}]*!important/s);
  assert.match(css, /body\[data-theme="night"\] \.question-actions \.assist-btn/);
  assert.match(css, /body\[data-theme="night"\] \.question-list-entry/);
  const courseCss = fs.readFileSync(path.join(root, "course-structure.css"), "utf8");
  assert.match(courseCss, /body\[data-theme="night"\] \.course-switcher/);
  assert.match(courseCss, /body\[data-theme="night"\] \.course-code-dialog/);
  const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
  const appVersion = html.match(/<meta name="app-version" content="([^"]+)"/)?.[1];
  assert.ok(appVersion, "app version metadata should be present");
  assert.ok(html.includes("styles.css?v=" + appVersion), "main stylesheet should match the current app version");
  assert.match(html, /course-structure\.css\?v=[^"]+/);
});
test("index has no literal escaped newline between script tags", () => {
  const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
  assert.doesNotMatch(html, /\\n/);
  const questionLists = html.indexOf('question-lists.js?v=');
  const courseStructure = html.indexOf('<script src="course-structure.js');
  assert.ok(questionLists !== -1 && courseStructure !== -1 && questionLists < courseStructure, "question lists and course structure scripts should be present in order");
});

test("main revision button effects use real SVG and masked overlay elements", () => {
  const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
  const effects = fs.readFileSync(path.join(root, "main-revisions-effects.css"), "utf8");
  for (const layer of ["main-revision-effect-aura", "main-revision-effect-reflection", "main-revision-effect-particles", "main-revision-effect-arcs"]) {
    assert.ok(html.includes(layer), "index should include visible effect layer " + layer);
    assert.ok(effects.includes("." + layer), "effect stylesheet should style " + layer);
  }
  for (const animation of ["courseMetalSweep", "courseParticle", "courseAuraBreath", "lightningDischarge", "testAuraBreath"]) {
    assert.ok(effects.includes("@keyframes " + animation), "missing animation " + animation);
  }
});

test("cinematic revision effects use masked gold light and SVG lightning", () => {
  const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
  const effects = fs.readFileSync(path.join(root, "main-revisions-effects.css"), "utf8");
  assert.match(html, /main-revision-effect-particles/);
  assert.match(html, /lightning-bolt-one/);
  assert.match(effects, /mask-image:url\("assets\/Boutoon%20COURS/);
  assert.match(effects, /mask-image:url\("assets\/bouton%20TEST/);
  assert.match(html, /feTurbulence/);
  assert.match(effects, /lightningDischarge/);
  assert.match(effects, /prefers-reduced-motion:reduce/);
  assert.match(html, /20261213-cinematic-revision-effects1/);
});
