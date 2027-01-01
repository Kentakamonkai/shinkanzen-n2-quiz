"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const root = path.join(__dirname, "..");
const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
const script = fs.readFileSync(path.join(root, "courses-chuukyu1.js"), "utf8");
const styles = fs.readFileSync(path.join(root, "courses-chuukyu1.css"), "utf8");

test("Cours 中級1 has exactly five independent native disclosure sections", () => {
  const start = html.indexOf('<section id="screen-courses-chuukyu1"');
  const end = html.indexOf('<section id="screen-course-n2"', start);
  assert.ok(start >= 0 && end > start, "the 中級1 course screen must exist before the legacy N2 course screen");
  const screen = html.slice(start, end);
  const blocks = [...screen.matchAll(/<details class="courses-chuukyu1-block" data-course-block="([^"]+)">/g)];
  assert.deepEqual(blocks.map(match => match[1]), ["kanji", "vocabulary", "n3", "n2", "theme-betsu"]);
  assert.equal((screen.match(/<summary>/g) || []).length, 5);
  assert.doesNotMatch(screen, /<details[^>]+\sopen(?:\s|>)/i, "sections start collapsed but can be opened independently");
});

test("the five course blocks preserve the canonical inventory totals and group outlines", () => {
  const start = html.indexOf('<section id="screen-courses-chuukyu1"');
  const end = html.indexOf('<section id="screen-course-n2"', start);
  const screen = html.slice(start, end);
  for (const expected of ['>773<', '>606<', '>400<', '>440<', '>381<']) {
    assert.ok(screen.includes(expected), "missing canonical total " + expected);
  }
  assert.match(screen, /data-course-home="step2e"/);
  assert.match(screen, /data-course-home="week3"/);
  assert.match(screen, /<li>J<strong>65<\/strong><\/li>/);
  assert.match(screen, /<li>8<strong>54<\/strong><\/li>/);
  assert.match(screen, /語彙 38 · 文法 15 · 漢字 23/);
});

test("the overview is localized in all 11 supported application languages", () => {
  for (const locale of ['fr', 'en', 'vi', '"zh-CN"', '"zh-TW"', 'ko', 'es', 'it', 'ne', 'my', 'be']) {
    assert.ok(script.includes(locale + ":"), "missing course overview locale " + locale);
  }
  assert.match(script, /window\.setAppLanguage/);
  assert.match(script, /function translate\(\)/);
});

test("中級2 keeps its existing courses screen and the existing N2 course remains reachable", () => {
  assert.match(script, /active !== "2".*screen\("courses-chuukyu1"\)/s);
  assert.match(script, /course-n2-open-from-chuukyu1/);
  assert.match(script, /KIMATSU_N2_COURSE\?\.open/);
  assert.match(script, /course-n2-back/);
  assert.match(html, /<script src="courses-chuukyu1\.js\?/);
});

test("the overview has visible keyboard focus and responsive layouts", () => {
  assert.match(styles, /summary:focus-visible/);
  assert.match(styles, /@media\(max-width:620px\)/);
  assert.match(styles, /prefers-reduced-motion/);
});
