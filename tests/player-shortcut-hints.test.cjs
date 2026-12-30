const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const root = path.join(__dirname, "..");
const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
const js = fs.readFileSync(path.join(root, "dashboard-home-layout.js"), "utf8");
const css = fs.readFileSync(path.join(root, "dashboard-button-materials.css"), "utf8");
const finalCss = fs.readFileSync(path.join(root, "dashboard-request-repairs.css"), "utf8");

test("player shortcut hints are attached to the three intended dashboard actions", () => {
  for (const id of ["dashboard-progress-btn", "dashboard-sessions-btn", "dashboard-mistakes-btn"]) {
    assert.match(html, new RegExp('id="' + id + '"'));
    assert.match(js, new RegExp("'" + id + "'"));
  }
  assert.match(js, /player-shortcut-hint/);
  assert.doesNotMatch(js, /playerShortcutHintTimer|setTimeout/);
});

test("shortcut captions are localized for every supported app language", () => {
  const expected = {
    fr: ["Stats", "Sessions", "Erreurs"],
    en: ["Stats", "Sessions", "Errors"],
    vi: ["Thống kê", "Phiên học", "Lỗi"],
    "zh-CN": ["统计", "学习记录", "错题"],
    "zh-TW": ["統計", "學習紀錄", "錯題"],
    ko: ["통계", "학습 기록", "오답"],
    es: ["Estadísticas", "Sesiones", "Errores"],
    it: ["Statistiche", "Sessioni", "Errori"],
    ne: ["तथ्याङ्क", "सत्रहरू", "गल्तीहरू"],
    my: ["စာရင်းအင်း", "လေ့လာမှုများ", "အမှားများ"],
    be: ["Статыстыка", "Сесіі", "Памылкі"]
  };
  for (const [language, labels] of Object.entries(expected)) {
    const localeKey = language === "zh-CN" || language === "zh-TW" ? "'" + language + "'" : language;
    assert.ok(js.includes(localeKey + ": ["), language + " locale exists");
    for (const label of labels) assert.ok(js.includes(label), language + " includes " + label);
  }
});

test("localized shortcut captions remain visible permanently without layout shift", () => {
  assert.match(css, /player-shortcut-hint[\\s\\S]*?min-height:11px/);
  assert.match(css, /opacity:1;[\s\S]*?visibility:visible/);
  assert.doesNotMatch(css, /show-player-shortcut-hints/);
  assert.doesNotMatch(js, /showPlayerShortcutCaptions|playerShortcutHintTimer|setTimeout/);
  assert.match(js, /updatePlayerShortcutCaptions\(\)/);
});

test("player-card Stats, Sessions and Errors use the original high-resolution main icon artwork after the final cascade", () => {
  assert.ok(css.includes('assets/main-icons-transparent.png'), 'base player-card stylesheet references the supplied sprite');
  assert.match(css, /background-size:240px 135px/);
  assert.match(css, /#dashboard-progress-btn[\s\S]*?background-position:-189px -48px/);
  assert.match(css, /#dashboard-sessions-btn[\s\S]*?background-position:-144px -50px/);
  assert.match(css, /#dashboard-mistakes-btn[\s\S]*?background-position:-98px -46px/);
  assert.ok(finalCss.includes('background-image:url("./assets/main-icons-transparent.png")!important;'));
  assert.ok(finalCss.includes('background-position:-144px -37px!important;'));
  assert.ok(finalCss.includes('background-position:-110px -38px!important;'));
  assert.ok(finalCss.includes('background-position:-75px -35px!important;'));
  assert.ok(finalCss.includes('display:none!important;'));
});

test("player shortcuts use the compact 32px artwork and 44px button with captions close below", () => {
  assert.match(finalCss, /height:44px!important/);
  assert.match(finalCss, /min-height:44px!important/);
  assert.match(finalCss, /width:32px!important/);
  assert.match(finalCss, /height:32px!important/);
  assert.match(finalCss, /background-size:183px 103px!important/);
  assert.match(finalCss, /\.player-shortcut-item\{[\s\S]*?gap:1px!important/);
  assert.match(finalCss, /\.player-shortcut-hint\{[\s\S]*?height:10px!important/);
});
