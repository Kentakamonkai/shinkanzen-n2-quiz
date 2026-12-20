const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const root = path.join(__dirname, "..");
const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
const css = fs.readFileSync(path.join(root, "styles.css"), "utf8");
const worker = fs.readFileSync(path.join(root, "service-worker.js"), "utf8");

test("Repeat-question notice stays below question actions and above the prompt", () => {
  const actions = html.indexOf('class="question-meta-actions"');
  const note = html.indexOf('id="question-repeat-note"');
  const prompt = html.indexOf('id="question-prompt"');
  assert.ok(actions >= 0 && note > actions && prompt > note);
});

test("Repeat-question notice is compact, centered and subtly red", () => {
  const rules = css.slice(css.lastIndexOf("/* Compact, centered repeat-question notice"));
  assert.match(rules, /\.question-repeat-note\{[\s\S]*?display:flex/);
  assert.match(rules, /align-items:center/);
  assert.match(rules, /text-align:center/);
  assert.match(rules, /font-size:11px/);
  assert.match(rules, /background:rgba\(168,77,66,/);
  assert.match(rules, /\.dark-mode \.question-repeat-note/);
});

test("Feedback and Settings shortcuts are swapped in the top bar", () => {
  const feedback = html.indexOf('<button id="feedback-nav-btn"');
  const settings = html.indexOf('<button id="settings-open"');
  assert.ok(feedback >= 0 && settings > feedback);
});

test("PWA cache is bumped for the UI update", () => {
  assert.equal(Number(worker.match(/akamonkai-study-pwa-v([0-9]+)/)?.[1]), 105);
});
