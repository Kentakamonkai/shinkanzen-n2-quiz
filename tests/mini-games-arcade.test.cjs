const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const root = path.join(__dirname, "..");
const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
const app = fs.readFileSync(path.join(root, "app.js"), "utf8");
const css = fs.readFileSync(path.join(root, "styles.css"), "utf8");
const worker = fs.readFileSync(path.join(root, "service-worker.js"), "utf8");

test("Arcade modal assets use a fresh cache-busting release version", () => {
  assert.match(html, /app-version" content="20270101-arcade-modal-cache3/);
  assert.ok(html.includes('href="styles.css?v=20270101-arcade-modal-cache3'));
  assert.ok(html.includes('src="app.js?v=20270101-arcade-modal-cache3'));
  assert.match(worker, /akamonkai-study-pwa-v157/);
});

test("Mini-jeux dashboard uses the new arcade cards and accessible launch dialog", () => {
  assert.match(html, /class="game-zone arcade-zone"/);
  assert.match(html, /class="game-grid arcade-grid"/);
  for (const mode of ["boss", "survival", "smart", "timed"]) {
    assert.match(html, new RegExp('class="game-card arcade-card[^"]*" data-mode="' + mode + '"'));
  }
  assert.match(html, /id="mini-game-dialog" class="arcade-dialog-backdrop" hidden/);
  assert.match(html, /role="dialog" aria-modal="true"/);
  assert.match(html, /id="mini-game-dialog-start"/);
});

test("Mini-jeux cards open a localized confirmation dialog before launching", () => {
  assert.match(app, /const MINI_GAME_DIALOG_COPY=/);
  for (const language of ["fr", "en", "vi", "zh-CN", "zh-TW", "ko", "es", "it", "ne", "my", "be"]) {
    assert.ok(app.includes(language + ":{start:") || app.includes('"' + language + '":{start:'), "missing localized copy for " + language);
  }
  assert.match(app, /openMiniGameDialog\(button\.dataset\.mode,button\)/);
  assert.match(app, /startSelectedMode\(mode\)/);
  assert.match(app, /event\.key==="Escape"[^\n]*closeMiniGameDialog/);
  assert.match(app, /mode!=="smart"\|\|smartUnlocked\(\)/);
});

test("Time Attack preserves 中級1 choices and scopes 中級2 to its available subjects", () => {
  for (const subject of ["all", "文法N2", "文法N3", "テーマ別", "語彙", "漢字"]) {
    assert.ok(html.includes('data-time-attack-subject="' + subject + '"'), "missing 中級1 subject " + subject);
  }
  assert.match(app, /const courseTwo=activeCourseId\(\)==="2";/);
  assert.match(app, /detail:"文法N2 · テーマ別 · 漢字"/);
  assert.match(app, /activeCourseId\(\)==="2"&&\(subject==="文法N3"\|\|subject==="語彙"\)/);
  assert.match(app, /startTimeAttackForSubject\(button\.dataset\.timeAttackSubject\)/);
});

test("Arcade redesign has responsive metallic blue styling and a refreshed PWA cache", () => {
  assert.match(css, /\.game-zone\.arcade-zone/);
  assert.match(css, /\.arcade-dialog-backdrop/);
  assert.match(css, /@media\(max-width:650px\)/);
  assert.match(css, /prefers-reduced-motion:reduce/);
  assert.match(worker, /akamonkai-study-pwa-v[0-9]+/);
});


test("Smart Review dialog uses the actual repeated-topic unlock rule", () => {
  assert.ok(app.includes('const ruleLines=mode==="smart"?[(SMART_REVIEW_COPY[state.lang]||SMART_REVIEW_COPY.en).locked'));
  assert.ok(app.includes("collectMistakeNotebook(false).filter(item=>item.count>=2).length>=3"));
});

test("Mini-game dialog traps keyboard focus and restores the invoking card", () => {
  assert.ok(app.includes("activeMiniGameDialogTrigger=trigger||document.activeElement"));
  assert.ok(app.includes("if(trigger?.isConnected)trigger.focus()"));
  assert.ok(app.includes("if(event.shiftKey&&document.activeElement===first)"));
});
