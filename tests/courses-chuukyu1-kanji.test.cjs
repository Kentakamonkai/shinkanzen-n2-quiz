"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const root = path.join(__dirname, "..");
const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
const courseScript = fs.readFileSync(path.join(root, "courses-chuukyu1.js"), "utf8");
const serviceWorker = fs.readFileSync(path.join(root, "service-worker.js"), "utf8");

test("Cours 中級1 exposes the standalone 773-card 漢字 course", () => {
  const start = html.indexOf('<details class="courses-chuukyu1-block" data-course-block="kanji">');
  const end = html.indexOf("</details>", start);
  assert.ok(start >= 0 && end > start, "the standalone kanji block must exist");
  const block = html.slice(start, end);
  assert.match(block, /courses-chuukyu1-open-kanji/);
  assert.match(block, /data-course-home="openKanjiStudy"/);
  assert.match(courseScript, /screen\("kanji-study"\)/);
  assert.match(courseScript, /KANJI_ACTION_COPY/);
  for (const locale of ['fr','en','vi','"zh-CN"','"zh-TW"','ko','es','it','ne','my','be']) {
    assert.ok(courseScript.includes(locale + ":"), "missing localized kanji action for " + locale);
  }
});

test("the integrated kanji bank contains all 773 source fiches with readings and examples", () => {
  const context = { window: { KANJI_STUDY_DATA: [] } };
  for (const file of [
    "kanji-study-data.js",
    "kanji-study-data-1-90.js",
    "kanji-study-data-91-190.js",
    "kanji-study-data-191-250.js"
  ]) {
    vm.runInNewContext(fs.readFileSync(path.join(root, file), "utf8"), context, { filename: file });
  }
  const rows = context.window.KANJI_STUDY_DATA;
  assert.equal(rows.length, 773);
  assert.equal(rows.filter(row => row.step === 1).length, 35);
  assert.equal(rows.filter(row => row.step === 2).length, 738);
  for (const [index, row] of rows.entries()) {
    for (const field of ["kanji","word","reading","example"]) {
      assert.equal(typeof row[field], "string", "row " + index + " is missing " + field);
      assert.ok(row[field].trim(), "row " + index + " has an empty " + field);
    }
  }
});

test("the existing kanji study screen and all four data scripts remain loaded", () => {
  assert.match(html, /id="screen-kanji-study"/);
  for (const file of ["kanji-study-data.js","kanji-study-data-1-90.js","kanji-study-data-91-190.js","kanji-study-data-191-250.js","kanji-study.js"]) {
    assert.ok(html.includes('src="' + file), "missing script " + file);
  }
});

test("the service worker refreshes its cache for the kanji course entry point", () => {
  assert.match(serviceWorker, /akamonkai-study-pwa-v158/);
  assert.ok(serviceWorker.includes('"\.\/courses-chuukyu1.js"'));
});
