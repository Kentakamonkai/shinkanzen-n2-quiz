"use strict";

const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const { test } = require("node:test");
const runtime = require("../scripts/kotoba-canonical-runtime.js");
const n3AdapterApi = require("../scripts/kotoba-n3-consumer-adapter.js");
const canonicalBank = require("../data/kotoba-n3.v1.json");

function fixture() {
  const bank = Array.from({ length: 400 }, (_, index) => {
    const id = "n3-question-" + String(index + 1).padStart(3, "0");
    const sourceFile = index < 293 ? "n3-data.js" : "n3-manual-data.js";
    const choices = ["A", "B", "C", "D"].map((text, choice) => ({
      id: id + ":choice:" + choice, text
    }));
    return {
      schemaVersion: 1, id, module: "文法N3", kind: "choice",
      source: { language: "ja", prompt: "日本語の質問 " + id },
      choices, answer: { choiceId: choices[1].id },
      provenance: { sourceFile, sourceId: id }
    };
  });
  const index = runtime.indexCanonicalBanks([bank]);
  return { bank, adapter: n3AdapterApi.createN3ConsumerAdapter(index, bank) };
}

function legacy(record, order = [0, 1, 2, 3]) {
  return {
    id: record.id,
    prompt: record.source.prompt,
    choices: order.map(position => record.choices[position].text),
    answer: order.indexOf(1),
    block: "1",
    source: "new"
  };
}

test("N3 adapter indexes all 400 canonical questions using stable IDs and source provenance", () => {
  const { adapter } = fixture();
  assert.equal(adapter.size, 400);
});

test("N3 adapter resolves exact Japanese source and projects the canonical question", () => {
  const { bank, adapter } = fixture();
  const q = legacy(bank[12]);
  const view = adapter.toDisplayQuestion(q);
  assert.equal(view.canonicalId, bank[12].id);
  assert.equal(view.prompt, bank[12].source.prompt);
  assert.deepEqual(Array.from(view.choices), q.choices);
  assert.equal(view.answer, q.answer);
});

test("N3 adapter preserves saved shuffled choice order and the corresponding answer index", () => {
  const { bank, adapter } = fixture();
  const q = legacy(bank[18], [2, 1, 3, 0]);
  const view = adapter.toDisplayQuestion(q);
  assert.deepEqual(Array.from(view.choices), q.choices);
  assert.equal(view.answer, 1);
});

test("N3 adapter rejects prompt, choice and answer mismatches without fuzzy matching", () => {
  const { bank, adapter } = fixture();
  const q = legacy(bank[5]);
  assert.throws(() => adapter.resolve({ ...q, prompt: "別の質問" }), /prompt/);
  assert.throws(() => adapter.resolve({ ...q, choices: ["A", "B", "X", "D"] }), /choice content/);
  assert.throws(() => adapter.resolve({ ...q, answer: 0 }), /correct answer/);
  assert.equal(adapter.resolve({ ...q, id: undefined }), null);
});

test("N3 adapter rejects incomplete banks and untrusted provenance", () => {
  const { bank } = fixture();
  assert.throws(() => n3AdapterApi.createN3ConsumerAdapter(new Map(), bank.slice(1)), /400/);
  const invalid = bank.map(record => ({ ...record }));
  invalid[0] = { ...invalid[0], provenance: { sourceFile: "unknown.js", sourceId: invalid[0].id } };
  const index = runtime.indexCanonicalBanks([invalid]);
  assert.throws(() => n3AdapterApi.createN3ConsumerAdapter(index, invalid), /Invalid canonical N3/);
});

test("N3 production consumer lazily initializes canonical banks and keeps legacy session storage intact", () => {
  const root = path.join(__dirname, "..");
  const n3 = fs.readFileSync(path.join(root, "n3.js"), "utf8");
  const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
  const worker = fs.readFileSync(path.join(root, "service-worker.js"), "utf8");
  assert.match(n3, /function ensureCanonicalN3Consumer\(/);
  assert.match(n3, /initializeCanonicalBanks\(/);
  assert.match(n3, /_canonicalQuestionId/);
  assert.match(n3, /shinkanzen-n3-study-v1/);
  assert.match(html, /scripts\/kotoba-n3-consumer-adapter\.js/);
  assert.match(worker, /akamonkai-study-pwa-v[0-9]+/);
  assert.match(worker, /\.\/scripts\/kotoba-n3-consumer-adapter\.js/);
});

test("real canonical N3 bank contains 400 unique stable source IDs with approved source files", () => {
  assert.equal(canonicalBank.length, 400);
  assert.equal(new Set(canonicalBank.map(record => record.provenance.sourceId)).size, 400);
  for (const record of canonicalBank) {
    assert.equal(record.module, "文法N3");
    assert.equal(typeof record.provenance.sourceId, "string");
    assert.ok(record.provenance.sourceId.length > 0);
    assert.ok(["n3-data.js", "n3-manual-data.js"].includes(record.provenance.sourceFile));
  }
  const index = runtime.indexCanonicalBanks([canonicalBank]);
  const adapter = n3AdapterApi.createN3ConsumerAdapter(index, canonicalBank);
  for (const record of canonicalBank) {
    const choices = record.choices.map(choice => choice.text);
    const answer = record.choices.findIndex(choice => choice.id === record.answer.choiceId);
    const view = adapter.toDisplayQuestion({ id: record.provenance.sourceId, prompt: record.source.prompt, choices, answer });
    assert.equal(view.canonicalId, record.id);
    assert.equal(view.answer, answer);
  }
});

test("all live N3 legacy questions match their canonical Japanese prompt, choices and answer", () => {
  const root = path.join(__dirname, "..");
  const context = { window: {} };
  vm.runInNewContext(fs.readFileSync(path.join(root, "n3-manual-data.js"), "utf8"), context);
  vm.runInNewContext(fs.readFileSync(path.join(root, "n3-data.js"), "utf8"), context);
  const legacyQuestions = context.window.N3_QUIZ_DATA.questions;
  assert.equal(legacyQuestions.length, 400);
  const index = runtime.indexCanonicalBanks([canonicalBank]);
  const adapter = n3AdapterApi.createN3ConsumerAdapter(index, canonicalBank);
  for (const question of legacyQuestions) {
    const display = adapter.toDisplayQuestion(question);
    assert.ok(display, "Missing canonical mapping for " + question.id);
    const canonical = canonicalBank.find(record => record.provenance.sourceId === question.id);
    assert.equal(display.prompt, canonical.source.prompt, question.id);
    assert.deepEqual(Array.from(display.choices), Array.from(question.choices), question.id);
    assert.equal(display.answer, question.answer, question.id);
  }
});
