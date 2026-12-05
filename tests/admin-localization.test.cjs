"use strict";

const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { test } = require("node:test");

const adminSource = fs.readFileSync(path.join(__dirname, "..", "admin.js"), "utf8");
const htmlSource = fs.readFileSync(path.join(__dirname, "..", "index.html"), "utf8");
const locales = ["vi", "zh-CN", "zh-TW", "ko", "es", "it", "ne", "my", "fr", "en", "be"];

function extractJsonAssignment(source, marker) {
  const markerIndex = source.indexOf(marker);
  assert.notEqual(markerIndex, -1, "Missing " + marker);
  const start = source.indexOf("{", markerIndex);
  let depth = 0;
  let quote = false;
  let escaped = false;
  for (let index = start; index < source.length; index++) {
    const char = source[index];
    if (quote) {
      if (escaped) escaped = false;
      else if (char === "\\") escaped = true;
      else if (char === '"') quote = false;
      continue;
    }
    if (char === '"') quote = true;
    else if (char === "{") depth++;
    else if (char === "}") {
      depth--;
      if (depth === 0) return JSON.parse(source.slice(start, index + 1));
    }
  }
  throw new Error("Could not parse " + marker);
}

const copy = extractJsonAssignment(adminSource, "const ADMIN_COPY=");

test("admin translations cover all 11 locales with identical non-empty keys", () => {
  assert.deepEqual(Object.keys(copy).sort(), [...locales].sort());
  const expected = Object.keys(copy.fr).sort();
  for (const locale of locales) {
    assert.deepEqual(Object.keys(copy[locale]).sort(), expected, locale + " key parity");
    for (const [key, value] of Object.entries(copy[locale])) {
      assert.equal(typeof value, "string", locale + " / " + key + " must be text");
      assert.ok(value.trim(), locale + " / " + key + " must not be empty");
    }
  }
});

test("every static admin translation attribute has a dictionary entry", () => {
  const keys = [...htmlSource.matchAll(/data-admin-i18n(?:-placeholder|-aria)?="([^"]+)"/g)].map((match) => match[1]);
  assert.ok(keys.length >= 70, "Expected broad admin coverage");
  for (const key of keys) {
    assert.ok(copy.fr[key], "Missing static admin key: " + key);
    for (const locale of locales) assert.ok(copy[locale][key] || extra[locale][key], "Missing " + locale + " / " + key);
  }
});

test("every runtime adminText key exists in all locales", () => {
  const extra = extractJsonAssignment(adminSource, "const ADMIN_EXTRA_COPY=");
  const keys = [...adminSource.matchAll(/adminText\(["']([^"']+)["']/g)].map((match) => match[1]);
  assert.ok(keys.length >= 30, "Expected dynamic admin coverage");
  for (const key of keys) {
    assert.ok(copy.fr[key] || extra.fr[key], "Missing runtime key: " + key);
    for (const locale of locales) assert.ok(copy[locale][key] || extra[locale][key], "Missing " + locale + " / " + key);
  }
});

test("admin language follows the app language preference", () => {
  assert.ok(adminSource.includes('localStorage.getItem("shinkanzenN2Language")'));
  assert.ok(adminSource.includes("function translateAdminStatic()"));
  assert.ok(adminSource.includes('if(name==="admin")translateAdminStatic()'));
  assert.ok(adminSource.includes("toLocaleString(adminLocale())"));
});

test("admin script remains syntactically valid", () => {
  assert.doesNotThrow(() => new Function(adminSource));
});

test("admin history and design lab copy covers all 11 locales", () => {
  const extra = extractJsonAssignment(adminSource, "const ADMIN_EXTRA_COPY=");
  const expected = ["historyCount","historyEmpty","currentVersion","mergedUpdate","pullRequest","releaseNote","prototype","keep","kept","countdown","independentAccess","profile","stats","sessions","errors","level","exp","rank","playerId"].sort();
  assert.deepEqual(Object.keys(extra).sort(), [...locales].sort());
  for (const locale of locales) {
    assert.deepEqual(Object.keys(extra[locale]).sort(), expected, locale + " extra key parity");
    for (const [key, value] of Object.entries(extra[locale])) assert.ok(value.trim(), locale + " / " + key);
  }
});

test("admin history and design lab use localized runtime labels", () => {
  const lab = fs.readFileSync(path.join(__dirname, "..", "admin-design-lab.js"), "utf8");
  for (const key of ["historyCount","historyEmpty","currentVersion","mergedUpdate","pullRequest"]) assert.ok(adminSource.includes(key));
  for (const key of ["prototype","keep","kept","countdown","independentAccess","profile","stats","sessions","errors","level","exp","rank","playerId"]) assert.ok(lab.includes(key));
  assert.ok(adminSource.includes("window.adminTranslate=adminText"));
  assert.ok(adminSource.includes("toLocaleDateString(adminLocale()"));
  assert.doesNotThrow(() => new Function(lab));
});

test("changelog entries remain sourced from merged pull requests", () => {
  const changelog = fs.readFileSync(path.join(__dirname, "..", "admin-changelog.js"), "utf8");
  assert.ok(changelog.includes("window.ADMIN_CHANGELOG"));
  assert.match(changelog, /"number":\s*61/);
  assert.doesNotMatch(changelog, /"number":\s*69/);
  assert.doesNotMatch(changelog, /"number":\s*70/);
});
