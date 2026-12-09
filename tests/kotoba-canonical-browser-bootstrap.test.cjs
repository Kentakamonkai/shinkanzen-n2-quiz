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
  const bootstrapPath = html.indexOf("scripts/kotoba-canonical-browser-bootstrap.js");
  assert.ok(runtimePath >= 0, "canonical runtime script is loaded");
  assert.ok(adapterPath > runtimePath, "legacy adapter loads after canonical runtime");
  assert.ok(bootstrapPath > adapterPath, "lazy bootstrap loads after the adapter");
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
  vm.runInNewContext(
    fs.readFileSync(path.join(ROOT, "scripts", "kotoba-canonical-browser-bootstrap.js"), "utf8"),
    context,
    { filename: "kotoba-canonical-browser-bootstrap.js" }
  );
  assert.equal(typeof window.KOTOBA_CANONICAL_BROWSER_BOOTSTRAP.initializeCanonicalBanks, "function");
  assert.equal(window.existingValue, "preserved");
  assert.equal(fetchCalls, 0, "loading the scripts does not fetch banks");
});


const EXPECTED_COUNTS = [200, 240, 400, 606, 773, 240];

function createBrowserContext() {
  const window = {};
  const context = { window };
  vm.runInNewContext(
    fs.readFileSync(path.join(ROOT, "scripts", "kotoba-canonical-runtime.js"), "utf8"),
    context,
    { filename: "kotoba-canonical-runtime.js" }
  );
  vm.runInNewContext(
    fs.readFileSync(path.join(ROOT, "scripts", "kotoba-canonical-browser-bootstrap.js"), "utf8"),
    context,
    { filename: "kotoba-canonical-browser-bootstrap.js" }
  );
  return window;
}

function createBanks(counts = EXPECTED_COUNTS) {
  return counts.map((count, bankIndex) => Array.from({ length: count }, (_, index) => ({
    schemaVersion: 1,
    id: "bank-" + bankIndex + "-" + index,
    source: { language: "ja", prompt: "日本語の問題" }
  })));
}

function createFetch(banks) {
  let call = 0;
  return async () => {
    const bank = banks[call++];
    return { ok: true, json: async () => bank };
  };
}

test("lazy bootstrap loads the six expected banks once and shares concurrent initialization", async () => {
  const window = createBrowserContext();
  const banks = createBanks();
  let calls = 0;
  const fetchImpl = async () => {
    const bank = banks[calls++];
    return { ok: true, json: async () => bank };
  };

  const first = window.KOTOBA_CANONICAL_BROWSER_BOOTSTRAP.initializeCanonicalBanks(fetchImpl);
  const second = window.KOTOBA_CANONICAL_BROWSER_BOOTSTRAP.initializeCanonicalBanks(fetchImpl);
  assert.equal(first, second, "concurrent callers receive the same promise");

  const result = await first;
  assert.equal(calls, 6);
  assert.deepEqual(Array.from(result.bankCounts), EXPECTED_COUNTS);
  assert.equal(result.totalCount, 2459);
  assert.equal(result.index.size, 2459);
  assert.equal(result.index.get("bank-4-772").id, "bank-4-772");
});

test("incorrect bank counts reject initialization and a later call can retry", async () => {
  const bootstrap = createBrowserContext().KOTOBA_CANONICAL_BROWSER_BOOTSTRAP;
  await assert.rejects(
    bootstrap.initializeCanonicalBanks(createFetch(createBanks([199, 240, 400, 606, 773, 240]))),
    /expected 200 records, found 199/
  );

  const result = await bootstrap.initializeCanonicalBanks(createFetch(createBanks()));
  assert.equal(result.totalCount, 2459);
});
