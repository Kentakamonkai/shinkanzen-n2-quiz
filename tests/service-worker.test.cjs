const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

test("service worker activation only deletes obsolete caches owned by this app", async () => {
  const listeners = new Map();
  const deleted = [];
  const cacheNames = [
    "akamonkai-study-pwa-v12",
    "akamonkai-study-pwa-v13",
    "unrelated-app-cache",
    "workbox-precache-v2"
  ];
  const self = {
    location: { origin: "https://study.example" },
    addEventListener(name, callback) { listeners.set(name, callback); },
    clients: { claim: async () => {} }
  };
  const caches = {
    keys: async () => cacheNames,
    delete: async name => { deleted.push(name); return true; }
  };
  const source = fs.readFileSync(path.join(__dirname, "..", "service-worker.js"), "utf8");
  vm.runInNewContext(source, { self, caches, URL, Promise });

  const activate = listeners.get("activate");
  assert.equal(typeof activate, "function", "activation handler should be registered");
  let activation;
  activate({ waitUntil(promise) { activation = promise; } });
  await activation;

  assert.deepEqual(deleted, ["akamonkai-study-pwa-v12", "akamonkai-study-pwa-v13"]);
  assert.ok(cacheNames.includes("unrelated-app-cache"));
  assert.ok(cacheNames.includes("workbox-precache-v2"));
});

test("service worker precaches every local JavaScript dependency referenced by the page", () => {
  const root = path.join(__dirname, "..");
  const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
  const worker = fs.readFileSync(path.join(root, "service-worker.js"), "utf8");
  const precache = new Set([...worker.matchAll(/"\.\/([^"]+)"/g)].map(match => match[1]));
  const localScripts = [...html.matchAll(/<script[^>]+src=["']([^"'?#]+)(?:\?[^"']*)?["']/g)]
    .map(match => match[1].replace(/^\.\//, ""))
    .filter(source => !/^https?:/.test(source));
  const missing = localScripts.filter(source => !precache.has(source));
  assert.deepEqual(missing, [], "all local scripts must be available in the offline app shell");
});


test("dashboard question-list shortcut uses the supplied transparent favorites artwork", () => {
  const root = path.join(__dirname, "..");
  const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
  const artwork = "assets/favorites-button-transparent.png";
  assert.match(html, /id="dashboard-question-lists-btn"[\s\S]*?dashboard-quick-link-icon[\s\S]*?<img[^>]+src="assets\/favorites-button-transparent\.png"/);
  assert.ok(fs.existsSync(path.join(root, artwork)), "the supplied favorites artwork must exist");
});


test("dashboard Admin shortcut uses the supplied transparent artwork", () => {
  const root = path.join(__dirname, "..");
  const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
  const artwork = "assets/admin-button-transparent.png";
  assert.match(html, /id="admin-open"[^>]*aria-label="Admin"[\s\S]*?<img[^>]+src="assets\/admin-button-transparent\.png"/);
  assert.ok(fs.existsSync(path.join(root, artwork)), "the supplied Admin artwork must exist");
  const css = fs.readFileSync(path.join(root, "styles.css"), "utf8");
  assert.match(css, /\.admin-open-btn\{[^}]*background:transparent/);
});


test("dashboard Agenda and Questions shortcuts render icons only and retain accessible names", () => {
  const root = path.join(__dirname, "..");
  const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
  const buttonMarkup = id => {
    const start = html.indexOf('<button id="' + id + '"');
    assert.notEqual(start, -1, id + " must remain available");
    const end = html.indexOf("</button>", start);
    assert.notEqual(end, -1, id + " must have a closing button tag");
    return html.slice(start, end + "</button>".length);
  };
  const agenda = buttonMarkup("dashboard-countdown-btn");
  const questions = buttonMarkup("dashboard-question-lists-btn");
  assert.match(agenda, /aria-label="Agenda"/);
  assert.match(agenda, /title="Agenda"/);
  assert.match(agenda, /important-icon--agenda/);
  assert.match(questions, /aria-label="Questions"/);
  assert.match(questions, /title="Questions"/);
  assert.ok(questions.includes("favorites-button-transparent.png"));
  for (const [id, markup] of [["Agenda", agenda], ["Questions", questions]]) {
    assert.equal(markup.replace(/<[^>]*>/g, "").trim(), "", id + " must have no visible text");
    assert.doesNotMatch(markup, /dashboard-quick-link-label/);
  }
  const materials = fs.readFileSync(path.join(root, "dashboard-button-materials.css"), "utf8");
  assert.ok(materials.includes(".dashboard-quick-link-label{") && materials.includes("display:none!important"));"));
  assert.ok(!materials.includes('content:"Agenda"'));
});

test("dashboard Mini-games section displays the supplied transparent header artwork", () => {
  const root = path.join(__dirname, "..");
  const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
  const artwork = "assets/mini-game-button-transparent.png";
  const section = html.match(/<section class="game-zone arcade-zone"[\s\S]*?<div class="game-zone-heading arcade-heading">/);
  assert.ok(section, "the Mini-games dashboard section must remain available");
  assert.match(section[0], /<img[^>]+class="arcade-heading-art"[^>]+src="assets\/mini-game-button-transparent\.png"/);
  assert.ok(fs.existsSync(path.join(root, artwork)), "the supplied Mini-games artwork must exist");
  const css = fs.readFileSync(path.join(root, "styles.css"), "utf8");
  assert.match(css, /\.arcade-heading-art\{[\s\S]*?object-fit:contain/);
});

