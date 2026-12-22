"use strict";

const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { test } = require("node:test");

const root = path.resolve(__dirname, "..");
const read = (name) => fs.readFileSync(path.join(root, name), "utf8");
const index = read("index.html");
const serviceWorker = read("service-worker.js");

function localPath(reference) {
  const clean = reference.split(/[?#]/, 1)[0];
  if (!clean || /^(?:[a-z]+:)?\/\//i.test(clean) || clean.startsWith("data:")) return null;
  return decodeURIComponent(clean.replace(/^\.\//, "").replace(/^\//, ""));
}

test("every local script and stylesheet referenced by index.html exists", () => {
  const references = [
    ...[...index.matchAll(/<script\b[^>]*\bsrc=["']([^"']+)["']/gi)].map((match) => match[1]),
    ...[...index.matchAll(/<link\b[^>]*\bhref=["']([^"']+)["'][^>]*>/gi)]
      .filter((match) => /stylesheet/i.test(match[0]))
      .map((match) => match[1])
  ];
  const missing = references
    .map((reference) => ({ reference, file: localPath(reference) }))
    .filter((item) => item.file && !fs.existsSync(path.join(root, item.file)));
  assert.deepEqual(missing, [], "Missing local assets: " + JSON.stringify(missing));
});

test("every first-party script loaded by index.html is precached by the Service Worker", () => {
  const scripts = [...index.matchAll(/<script\b[^>]*\bsrc=["']([^"']+)["']/gi)]
    .map((match) => localPath(match[1]))
    .filter(Boolean);
  const precached = new Set(
    [...serviceWorker.matchAll(/["']\.\/([^"']+)["']/g)].map((match) => localPath(match[1]))
  );
  const missing = scripts.filter((script) => !precached.has(script));
  assert.deepEqual(missing, [], "Scripts missing from APP_SHELL: " + missing.join(", "));
});

test("core learning and reliability entry points are loaded exactly once", () => {
  const required = [
    "error-monitor.js",
    "app.js",
    "n3.js",
    "n2.js",
    "kanji-study.js",
    "vocabulary.js",
    "theme-betsu.js",
    "collective-sync.js",
    "collective-dashboard.js",
    "admin.js",
    "pwa.js",
    "update-manager.js"
  ];
  const loaded = [...index.matchAll(/<script\b[^>]*\bsrc=["']([^"']+)["']/gi)]
    .map((match) => localPath(match[1]))
    .filter(Boolean);
  for (const file of required) {
    assert.equal(loaded.filter((entry) => entry === file).length, 1, file + " must load exactly once");
  }
});

test("Service Worker cache has an explicit version and only owns its app cache namespace", () => {
  assert.match(serviceWorker, /const CACHE_PREFIX\s*=\s*["']akamonkai-study-pwa-["']/);
  assert.match(serviceWorker, /const CACHE_NAME\s*=\s*["']akamonkai-study-pwa-v\d+["']/);
  assert.match(serviceWorker, /key\.startsWith\(CACHE_PREFIX\)/);
});
