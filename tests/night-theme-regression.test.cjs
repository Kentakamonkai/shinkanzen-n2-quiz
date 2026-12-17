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
  assert.match(html, /styles\.css\?v=[^"]+/, "main stylesheet should have a cache-busting version");
  assert.match(html, new RegExp("app\\.js\\?v=" + appVersion.replace(/[.*+?^${}()|[\\]\\\\]/g, "\\$&")));
  assert.match(html, /course-structure\.css\?v=[^"]+/);
});
test("index has no literal escaped newline between script tags", () => {
  const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
  assert.doesNotMatch(html, /\\n/);
  const questionLists = html.indexOf('question-lists.js?v=');
  const courseStructure = html.indexOf('<script src="course-structure.js');
  assert.ok(questionLists !== -1 && courseStructure !== -1 && questionLists < courseStructure, "question lists and course structure scripts should be present in order");
});
test("main revision buttons keep the black metallic panel and static original artwork", () => {
  const css = fs.readFileSync(path.join(root, "main-revisions-effects.css"), "utf8");
  const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
  assert.match(css, /linear-gradient\(145deg,#080a0e/);
  assert.match(css, /main-revision-courses \.main-revision-art\{width:91%/);
  assert.match(css, /main-revision-tests \.main-revision-art\{width:112%/);
  assert.doesNotMatch(css, /@keyframes|animation\s*:/);
  assert.doesNotMatch(html, /main-revision-effect|<svg[^>]*lightning/i);
});
