"use strict";

const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { test } = require("node:test");
const runtime = require("../scripts/kotoba-canonical-runtime.js");
const legacyAdapter = require("../scripts/kotoba-canonical-legacy-adapter.js");
const mainAdapterApi = require("../scripts/kotoba-main-consumer-adapter.js");

function record(id, sourceFile, sourceId, index) {
  const choices = ["A", "B", "C", "D"].map((label, choiceIndex) => ({
    id: id + ":choice:" + choiceIndex,
    text: id + " " + label
  }));
  return {
    schemaVersion: 1,
    id,
    module: "文法N2",
    kind: "choice",
    source: { language: "ja", prompt: "日本語の質問 " + id },
    choices,
    answer: { choiceId: choices[1].id },
    provenance: { sourceFile, sourceId }
  };
}

function fixture() {
  const base = Array.from({ length: 200 }, (_, index) => {
    const n = String(index + 1).padStart(3, "0");
    return record("n2-base-" + n, "data.js", "translationIndex:" + index, index);
  });
  const extra = Array.from({ length: 240 }, (_, index) => {
    const id = "n2-extra-" + String(Math.floor(index / 20) + 1).padStart(2, "0") + "-" +
      String((index % 20) + 1).padStart(3, "0");
    return record(id, "n2-extra-questions.js", id, index);
  });
  const banks = [base, extra];
  const index = runtime.indexCanonicalBanks(banks);
  return {
    banks,
    adapter: mainAdapterApi.createMainConsumerAdapter(index, banks, legacyAdapter)
  };
}

function legacyQuestion(canonical, extra = false) {
  return {
    ...(extra ? { id: canonical.id } : { translationIndex: Number(canonical.provenance.sourceId.split(":")[1]) }),
    prompt: canonical.source.prompt,
    choices: canonical.choices.map(choice => choice.text),
    answer: 1,
    grammar: "sample-grammar"
  };
}

test("shared N2 consumer maps all 200 base and 240 extra questions by explicit provenance", () => {
  const { adapter } = fixture();
  assert.equal(adapter.size, 440);
});

test("N2 base uses translationIndex only and never a visual or array position fallback", () => {
  const { banks, adapter } = fixture();
  const canonical = banks[0][37];
  const legacy = { ...legacyQuestion(canonical), questionIndex: 4 };
  assert.equal(adapter.resolve(legacy).id, canonical.id);
  assert.equal(adapter.toDisplayQuestion(legacy).canonicalId, canonical.id);
  assert.equal(adapter.resolve({ ...legacy, translationIndex: undefined, questionIndex: 37 }), null);
  assert.equal(adapter.resolve({ ...legacy, translationIndex: 200 }), null);
});

test("N2 extra questions resolve by their stable legacy question ID", () => {
  const { banks, adapter } = fixture();
  const canonical = banks[1][51];
  const legacy = legacyQuestion(canonical, true);
  const view = adapter.toDisplayQuestion(legacy);
  assert.equal(view.canonicalId, canonical.id);
  assert.equal(view.prompt, canonical.source.prompt);
  assert.deepEqual(Array.from(view.choices), canonical.choices.map(choice => choice.text));
  assert.equal(view.answer, 1);
  const mixed = { ...legacy, id: "mix-n2-" + canonical.id, _sourceSubject: "grammar" };
  assert.equal(adapter.resolve(mixed).id, canonical.id);
  assert.equal(adapter.toDisplayQuestion(mixed).canonicalId, canonical.id);
});

test("explicit mappings reject prompt, choice-order and correct-answer mismatches", () => {
  const { banks, adapter } = fixture();
  const canonical = banks[0][12];
  const legacy = legacyQuestion(canonical);
  assert.throws(() => adapter.resolve({ ...legacy, prompt: "別の質問" }), /prompt does not match/);
  assert.throws(() => adapter.resolve({
    ...legacy,
    choices: [legacy.choices[1], legacy.choices[0], legacy.choices[2], legacy.choices[3]]
  }), /choice order\/content mismatch/);
  assert.throws(() => adapter.resolve({ ...legacy, answer: 0 }), /correct answer does not match/);
});

test("invalid source provenance and incomplete canonical bank counts are rejected", () => {
  const { banks } = fixture();
  const badBase = banks[0].slice();
  badBase[0] = { ...badBase[0], provenance: { sourceFile: "unknown.js", sourceId: "translationIndex:0" } };
  const index = runtime.indexCanonicalBanks([badBase, banks[1]]);
  assert.throws(() => mainAdapterApi.createMainConsumerAdapter(index, [badBase, banks[1]], legacyAdapter), /Invalid canonical N2 consumer record/);
  assert.throws(() => mainAdapterApi.createMainConsumerAdapter(index, [banks[0].slice(1), banks[1]], legacyAdapter), /Expected 200 N2 base/);
});

test("shared app starts lazy canonical loading and renders N2 from the explicit canonical adapter", () => {
  const root = path.join(__dirname, "..");
  const app = fs.readFileSync(path.join(root, "app.js"), "utf8");
  const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
  const worker = fs.readFileSync(path.join(root, "service-worker.js"), "utf8");
  const start = app.slice(app.indexOf("function startSession("), app.indexOf("function ", app.indexOf("function startSession(") + 10));
  assert.match(app, /function ensureCanonicalMainConsumer\(/);
  assert.match(start, /hasCanonicalMainQuestion\(bank\)\)ensureCanonicalMainConsumer\(\)/);
  assert.match(app, /canonicalMainQuestionForDisplay\(current\(\)\)/);
  assert.match(app, /hasCanonicalMainQuestion\(restoredBank\)\)ensureCanonicalMainConsumer\(\)/);
  assert.match(app, /dataset\.canonicalQuestionId/);
  const translationStart = app.indexOf("function localizedTranslation(");
  const translationEnd = app.indexOf("const REVIEW_LOCATION_COPY", translationStart);
  const translationResolver = app.slice(translationStart, translationEnd);
  assert.ok(translationResolver.includes("Number.isInteger(question?.translationIndex)"));
  const translationBody = translationResolver.slice(translationResolver.indexOf("{") + 1);
  assert.equal(translationBody.includes("questionIndex"), false);
  assert.equal(translationBody.includes("activeBank.questions.indexOf"), false);

  assert.ok(html.indexOf("scripts/kotoba-canonical-browser-bootstrap.js") < html.indexOf("scripts/kotoba-main-consumer-adapter.js"));
  assert.ok(html.indexOf("app.js") < html.indexOf("scripts/kotoba-main-consumer-adapter.js"));
  assert.match(worker, /akamonkai-study-pwa-v[0-9]+/);
  assert.match(worker, /\.\/scripts\/kotoba-main-consumer-adapter\.js/);
});
