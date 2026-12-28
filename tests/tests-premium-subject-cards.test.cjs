const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const root = path.join(__dirname, "..");
const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
const css = fs.readFileSync(path.join(root, "styles.css"), "utf8");
const enhancementCss = fs.readFileSync(path.join(root, "tests-page-enhancements.css"), "utf8");
const worker = fs.readFileSync(path.join(root, "service-worker.js"), "utf8");

const sectionStart = html.indexOf('<section class="revision-section tests-subject-section"');
const sectionEnd = html.indexOf("</section>", sectionStart);
const section = html.slice(sectionStart, sectionEnd);

test("Tests subject cards use distinct Japanese engraved marks and progress indicators", () => {
  for (const [subject, mark] of [["文法N3","学"],["文法N2","文"],["語彙","語"],["漢字","漢"],["テーマ別","複"]]) {
    assert.match(section, new RegExp('<strong class="tests-card-title">' + subject + "</strong>"));
    assert.ok(section.includes(">" + mark + "</span>"));
  }
  assert.match(section, /data-tests-progress-value="n3"/);
  assert.match(section, /data-tests-progress-value="n2"/);
  assert.match(section, /data-tests-progress-value="vocab"/);
  assert.match(section, /data-tests-progress-value="kanji"/);
  assert.match(section, /data-tests-progress-value="theme"/);
});

test("Tests subject cards use the premium metallic typographic treatment", () => {
  const rules = css.slice(css.lastIndexOf("/* Premium typographic subject cards"));
  assert.match(rules, /linear-gradient\(138deg,#1b2b40/);
  assert.match(rules, /\.tests-card-title:after/);
  assert.match(rules, /text-align:center/);
  assert.match(rules, /:focus-visible/);
  assert.match(enhancementCss, /--tests-art-opacity/);
  assert.match(enhancementCss, /color-mix\(in srgb,var\(--card-accent\)/);
  assert.match(enhancementCss, /prefers-reduced-motion/);
});

test("PWA cache is bumped for the Tests card redesign", () => {
  assert.ok(Number(worker.match(/akamonkai-study-pwa-v([0-9]+)/)?.[1]) >= 113);
});

test("HTML asset versions match the current Tests page release", () => {
  const version = html.match(/<meta name="app-version" content="([^"]+)"/)?.[1];
  assert.ok(version);
  assert.match(html, new RegExp("app-version\\" content=\\"" + version + "\\""));
  assert.match(html, new RegExp("app\\\\.js\\\\?v=" + version));
  assert.match(html, /styles\.css\?v=[^"]+/);
  assert.match(html, /app\.js\?v=20261228-pr527-real-fixes2/);
});
