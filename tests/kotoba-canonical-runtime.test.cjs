"use strict";

const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const { test } = require("node:test");

const app = fs.readFileSync(path.join(__dirname, "..", "app.js"), "utf8");

function extractFunction(source, name) {
  const start = source.indexOf("function " + name + "(");
  assert.notEqual(start, -1, "missing function " + name);
  const open = source.indexOf("{", start);
  let depth = 0;
  let quote = null;
  let escaped = false;
  for (let i = open; i < source.length; i++) {
    const char = source[i];
    if (quote) {
      if (escaped) escaped = false;
      else if (char === "\\\\") escaped = true;
      else if (char === quote) quote = null;
      continue;
    }
    if (char === '"' || char === "'") {
      quote = char;
      continue;
    }
    if (char === "{") depth++;
    else if (char === "}" && --depth === 0) return source.slice(start, i + 1);
  }
  throw new Error("cannot extract " + name);
}

const context = vm.createContext({});
vm.runInContext(extractFunction(app, "canonicalQuestionTranslation") + ";this.resolve=canonicalQuestionTranslation;", context);
const resolve = context.resolve;
const unavailable = "Translation unavailable";

function question(kind, translation) {
  return {
    schemaVersion: 1,
    id: "test-question-001",
    kind: kind || "choice",
    translations: translation ? { fr: translation } : {}
  };
}

test("canonical runtime returns the verified prompt for the requested locale", () => {
  assert.equal(resolve(question("choice", { prompt: "Traduction française", status: "verified" }), "fr", unavailable), "Traduction française");
});

test("canonical runtime never displays draft or needs-review translations as verified", () => {
  for (const status of ["draft", "needs_review", "rejected"]) {
    assert.equal(resolve(question("choice", { prompt: "Texte non vérifié", status }), "fr", unavailable), unavailable);
  }
});

test("canonical runtime does not fall back to another locale", () => {
  const q = question("choice", { prompt: "English text", status: "verified" });
  q.translations.en = q.translations.fr;
  delete q.translations.fr;
  assert.equal(resolve(q, "fr", unavailable), unavailable);
});

test("canonical runtime uses definitions for flashcards", () => {
  const q = question("flashcard", { definition: "Définition française", status: "verified" });
  assert.equal(resolve(q, "fr", unavailable), "Définition française");
});

test("canonical runtime does not substitute a definition or explanation for a missing question prompt", () => {
  const q = question("choice", { definition: "Définition", explanation: "Explication", status: "verified" });
  assert.equal(resolve(q, "fr", unavailable), unavailable);
});

test("canonical runtime does not alter legacy question records", () => {
  assert.equal(resolve({ id: "legacy-question", translations: { fr: "Texte historique" } }, "fr", unavailable), null);
  assert.equal(resolve(null, "fr", unavailable), null);
});
