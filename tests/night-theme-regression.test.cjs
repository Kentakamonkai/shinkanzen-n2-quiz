const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const root = path.join(__dirname, "..");
test("night theme is disabled and legacy preferences fall back to classic", () => {
  const onboarding = fs.readFileSync(path.join(root, "onboarding.js"), "utf8");
  const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
  assert.match(onboarding, /const SITE_THEMES=\["sakura","matcha","retro","classic"\]/);
  assert.match(onboarding, /SITE_THEMES\.includes\(theme\)\?theme:"classic"/);
  assert.doesNotMatch(html, /<option[^>]+value="night"/);
  assert.match(html, /<option value="classic">Naturel<\/option>/);
});

test("index has no literal escaped newline between script tags", () => {
  const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
  assert.doesNotMatch(html, /\\n/);
  const courseStructure = html.indexOf('<script src="course-structure.js');
  const questionLists = html.indexOf("question-lists.js?v=");
  assert.ok(questionLists !== -1 && courseStructure !== -1 && questionLists < html.indexOf('app.js?v='), "favorites logic remains loaded before the app while its UI stays hidden");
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
