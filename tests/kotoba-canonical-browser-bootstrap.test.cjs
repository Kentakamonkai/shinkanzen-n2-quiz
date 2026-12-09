"use strict";

const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const { test } = require("node:test");

const ROOT = path.resolve(__dirname, "..");

test("production page exposes canonical runtime and adapter APIs after legacy scripts", () => {
  const html = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");
  const runtimePath = html.indexOf("scripts/kotoba-canonical-runtime.js");
  const adapterPath = html.indexOf("scripts/kotoba-canonical-legacy-adapter.js");
  assert.ok(runtimePath >= 0, "canonical runtime script is loaded");
  assert.ok(adapterPath > runtimePath, "legacy adapter loads after canonical runtime");
  for (const legacyPath of [
    "app.js", "n3.js", "kanji-study.js", "theme-betsu.js",
    "random-all-quiz.js", "collective-sync.js"
  ]) {
    assert.ok(html.indexOf(legacyPath) >= 0, legacyPath + " remains loaded");
    assert.ok(html.indexOf(legacyPath) < runtimePath, legacyPath + " loads before canonical runtime");
  }
});

test("loading the browser scripts exposes APIs without fetching or mutating application data", () => {
  let fetchCalls = 0;
  const window = { existingValue: "preserved" };
  const context = {
    window,
    fetch() {
      fetchCalls += 1;
      throw new Error("canonical banks must remain lazy until requested");
    }
  };
  vm.runInNewContext(
    fs.readFileSync(path.join(ROOT, "scripts", "kotoba-canonical-runtime.js"), "utf8"),
    context,
    { filename: "kotoba-canonical-runtime.js" }
  );
  vm.runInNewContext(
    fs.readFileSync(path.join(ROOT, "scripts", "kotoba-canonical-legacy-adapter.js"), "utf8"),
    context,
    { filename: "kotoba-canonical-legacy-adapter.js" }
  );
  assert.equal(typeof window.KOTOBA_CANONICAL_RUNTIME.loadCanonicalBanks, "function");
  assert.equal(typeof window.KOTOBA_CANONICAL_LEGACY_ADAPTER.createLegacyQuestionAdapter, "function");
  assert.equal(window.existingValue, "preserved");
  assert.equal(fetchCalls, 0, "loading the scripts does not fetch banks");
});
