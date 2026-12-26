const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const root = path.join(__dirname, "..");
const guidance = fs.readFileSync(path.join(root, "avatar-page-guidance.js"), "utf8");
const manager = fs.readFileSync(path.join(root, "kimatsu-avatar-manager.js"), "utf8");
const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
const worker = fs.readFileSync(path.join(root, "service-worker.js"), "utf8");
const locales = ["fr","vi","zh-CN","zh-TW","ko","es","it","ne","my","en","be"];

function loadGuidance() {
  const listeners = {};
  const document = {
    readyState:"complete",
    documentElement:{lang:"fr"},
    body:{},
    querySelector:() => null,
    addEventListener:() => {}
  };
  const window = {addEventListener:(name,fn) => {listeners[name]=fn;}};
  const context = {
    window, document, localStorage:{getItem:()=>"fr"},
    MutationObserver:class { observe(){} },
    setTimeout, clearTimeout
  };
  vm.runInNewContext(guidance, context);
  return window.KIMATSUAvatarPageGuidance;
}

test("every mapped screen has a distinct contextual key and all 11 locale translations", () => {
  const api = loadGuidance();
  assert.ok(api);
  assert.equal(api.sourceLocale, "ja");
  assert.deepEqual(Array.from(api.locales), locales);
  const screenIds = Object.keys(api.screens);
  assert.ok(screenIds.length >= 25, "expected broad coverage of the site's actual screens");
  const siteHtml = fs.readFileSync(path.join(root, "index.html"), "utf8");
  for (const [screenId,key] of Object.entries(api.screens)) {
    assert.ok(siteHtml.includes('id="' + screenId + '"'), screenId + " must exist in index.html");
    assert.ok(api.source[key], screenId + " needs a Japanese source phrase");
    for (const locale of locales) {
      assert.equal(typeof api.translations[locale]?.[key], "string", locale + " missing " + screenId);
      assert.ok(api.translations[locale][key].trim(), locale + " empty " + screenId);
    }
  }
});

test("unsupported locales do not silently fall back to French", () => {
  const api = loadGuidance();
  assert.equal(api.messageFor("screen-dashboard","fr"), "Tu préfères réviser les cours ou tester des examens personnalisés ?");
  assert.equal(api.messageFor("screen-dashboard","ja"), "");
  assert.equal(api.messageFor("screen-dashboard","unknown"), "");
});

test("quiz screens are excluded and instructions use the existing companion bubble API", () => {
  assert.match(guidance, /\/quiz\/i\.test\(id\)/);
  assert.match(manager, /if \(!activeScreen \|\| \/quiz\/i\.test\(activeScreen\.id\)/);
  assert.match(manager, /\["screen-result","screen-n3-result"\]\.includes\(activeScreen\.id\)/);
  assert.match(manager, /showInstruction/);
  assert.match(manager, /hideInstruction/);
  assert.match(manager, /bubble\.dataset\.kind = "page-instruction"/);
  assert.match(html, /avatar-page-guidance\.js\?v=20261223-dashboard-choice1/);
  assert.ok(/akamonkai-study-pwa-v[0-9]+/.test(worker));
  assert.match(worker, /avatar-page-guidance\.js\?v=20261223-dashboard-choice1/);
});
