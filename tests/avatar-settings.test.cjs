"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const settings = fs.readFileSync(path.join(__dirname, "..", "avatar-settings.js"), "utf8");
const manager = fs.readFileSync(path.join(__dirname, "..", "kimatsu-avatar-manager.js"), "utf8");
const html = fs.readFileSync(path.join(__dirname, "..", "index.html"), "utf8");
const worker = fs.readFileSync(path.join(__dirname, "..", "service-worker.js"), "utf8");

test("the companion and dialogue bubbles cannot be disabled from Settings", () => {
  assert.match(html, /id="avatar-settings-card"/);
  assert.doesNotMatch(html, /avatar-setting-(?:visible|dialogue)/);
  assert.doesNotMatch(settings, /kimatsu-avatar-(?:visible|dialogue)-v1/);
  assert.doesNotMatch(manager, /preference\("(?:visible|dialogue)"/);
  assert.match(manager, /target\.hidden = false/);
  assert.match(manager, /function showDialogue/);
  assert.doesNotMatch(manager, /if \(!preference\("dialogue"/);
});

test("companion settings heading and picker are localized in all eleven supported languages", () => {
  for (const locale of ["fr", "en", "vi", "zh-CN", "zh-TW", "ko", "es", "it", "ne", "my", "be"]) {
    assert.match(settings, new RegExp('(?:^|\\n)\\s*"?'+locale.replace(/[.*+?^${}()|[\\]\\\\]/g, "\\\\$&")+'"?\\s*:\\s*\\{'), "missing locale " + locale);
  }
  for (const key of ["title", "lead"]) assert.match(settings, new RegExp(key + ":"));
  assert.match(settings, /pickerTitle/);
});

test("the settings module is loaded and cached by the updated PWA shell", () => {
  assert.match(html, /avatar-settings\.js\?v=20261221-avatar-always-on1/);
  const cacheName = worker.match(/const CACHE_NAME = ["\'](akamonkai-study-pwa-[^"\']+)["\']/)?.[1];
  assert.ok(cacheName, "service worker must declare a versioned PWA cache");
  assert.match(cacheName, /^akamonkai-study-pwa-v\\d+$/, "PWA cache name must use the versioned cache convention");
  assert.match(worker, /"\.\/avatar-settings\.js"/);
});
