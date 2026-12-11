const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const root = path.join(__dirname, "..");

test("vocabulary results only show weeks represented in the current session", () => {
  const app = fs.readFileSync(path.join(root, "app.js"), "utf8");
  assert.match(app, /const resultChapters=state\.subjectId==="vocabulary"\?result\.chapters\.filter\(row=>row\.total>0\):result\.chapters/);
  assert.match(app, /resultChapters\.map\(row=>/);
});

test("the result page does not place the decorative panda over the player avatar", () => {
  const css = fs.readFileSync(path.join(root, "styles.css"), "utf8");
  assert.doesNotMatch(css, /#screen-result\.active:after/);
  assert.match(css, /#screen-subject\.active:after/);
  assert.match(css, /#screen-review\.active:after/);
});

test("the amateur-site disclaimer is removed from markup, runtime translations and styles", () => {
  const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
  const app = fs.readFileSync(path.join(root, "app.js"), "utf8");
  const css = fs.readFileSync(path.join(root, "styles.css"), "utf8");
  assert.doesNotMatch(html, /site-disclaimer|Site amateur/i);
  assert.doesNotMatch(app, /site-disclaimer|Site amateur|amateur project/i);
  assert.doesNotMatch(css, /site-disclaimer/);
});

test("main app and stylesheet cache versions match app metadata", () => {
  const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
  const version = html.match(/<meta name="app-version" content="([^"]+)"/)?.[1];
  assert.equal(version, "20261212-bilan-ui-fixes1");
  assert.ok(html.includes("styles.css?v=" + version));
  assert.ok(html.includes("app.js?v=" + version));
});
