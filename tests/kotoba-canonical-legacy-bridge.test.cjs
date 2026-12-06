"use strict";

const assert = require("node:assert/strict");
const { test } = require("node:test");
const runtime = require("../scripts/kotoba-canonical-runtime.js");
const bridgeApi = require("../scripts/kotoba-canonical-legacy-bridge.js");

function question(id) {
  return {
    schemaVersion: 1, id, module: "文法N2", kind: "choice",
    source: { language: "ja", prompt: "日本語の問題" },
    choices: [{ id: id + ":a", text: "A" }],
    answer: { choiceId: id + ":a" }, translations: {}
  };
}

test("legacy bridge resolves only explicitly declared stable ID pairs", () => {
  const a = question("canonical-a"), b = question("canonical-b");
  const index = runtime.indexCanonicalBanks([[b, a]]);
  const bridge = bridgeApi.createLegacyBridge(index, [
    { legacyId: "legacy-question-a", canonicalId: "canonical-a" },
    { legacyId: "legacy-question-b", canonicalId: "canonical-b" }
  ]);
  assert.equal(bridge.resolveId("legacy-question-a"), "canonical-a");
  assert.equal(bridge.resolveQuestion("legacy-question-a"), a);
  assert.equal(bridge.resolveQuestion("legacy-question-b"), b);
  assert.equal(bridge.resolveQuestion("unknown"), null);
  assert.equal(bridge.resolveQuestion("0"), null);
});

test("legacy bridge rejects duplicate aliases and unknown canonical targets", () => {
  const index = runtime.indexCanonicalBanks([[question("canonical-a")]]);
  assert.throws(() => bridgeApi.createLegacyBridge(index, [
    { legacyId: "legacy-a", canonicalId: "canonical-a" },
    { legacyId: "legacy-a", canonicalId: "canonical-a" }
  ]), /Duplicate legacy question ID/);
  assert.throws(() => bridgeApi.createLegacyBridge(index, [
    { legacyId: "legacy-a", canonicalId: "missing" }
  ]), /Unknown canonical question ID/);
});

test("legacy bridge rejects malformed mappings and does not infer positional aliases", () => {
  const index = runtime.indexCanonicalBanks([[question("canonical-a")]]);
  assert.throws(() => bridgeApi.createLegacyBridge(index, [{ legacyId: "legacy-a" }]), /requires legacyId and canonicalId/);
  const bridge = bridgeApi.createLegacyBridge(index, []);
  assert.equal(bridge.resolveQuestion("0"), null);
  assert.equal(bridge.resolveQuestion("legacy-a"), null);
  assert.equal(bridge.size, 0);
});
