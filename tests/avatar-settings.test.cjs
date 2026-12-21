"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const settings = fs.readFileSync(path.join(__dirname, "..", "avatar-settings.js"), "utf8");
const manager = fs.readFileSync(path.join(__dirname, "..", "kimatsu-avatar-manager.js"), "utf8");
const html = fs.readFileSync(path.join(__dirname, "..", "index.html"), "utf8");
const worker = fs.readFileSync(path.join(__dirname, "..", "service-worker.js"), "utf8");

test("avatar settings provide independent preferences with enabled-by-default persistence", () => {
  assert.match(settings, /const keys = \["visible", "dialogue"\]/);
  assert.match(settings, /avatar-setting-\$\{key\}/);
  assert.match(settings, /kimatsu-avatar-\$\{key\}-v1/);
  assert.match(settings, /saved === null \? true : saved === "true"/);
  assert.match(manager, /preference\("visible", true\)/);
  assert.match(manager, /preference\("dialogue", true\)/);
});

test("avatar settings are localized in all eleven supported interface languages", () => {
  for (const locale of ["fr", "en", "vi", "zh-CN", "zh-TW", "ko", "es", "it", "ne", "my", "be"]) {
    assert.match(settings, new RegExp('(?:^|\\n)\\s*"?'+locale.replace(/[.*+?^${}()|[\\]\\\\]/g, "\\\\$&")+'"?:\\s*\\{'), "missing locale " + locale);
  }
  for (const key of ["title", "lead", "visible", "visibleHint", "dialogue", "dialogueHint", "saved"]) {
    assert.match(settings, new RegExp(key + ":"));
  }
});

test("settings controls are accessible and the new module is loaded and cached", () => {
  assert.match(html, /id="avatar-settings-card"/);
  assert.match(html, /id="avatar-setting-visible" type="checkbox"/);
  assert.match(html, /id="avatar-setting-dialogue" type="checkbox"/);
  assert.match(html, /avatar-settings\.js\?v=20261221-avatar-settings-picker1/);
  assert.match(worker, /akamonkai-study-pwa-v11[3-9]/);
  assert.match(worker, /"\.\/avatar-settings\.js"/);
});
