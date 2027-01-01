"use strict";

const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const { test } = require("node:test");

const source = fs.readFileSync(path.resolve(__dirname, "../n3.js"), "utf8");

function extractFunction(text, name) {
  const start = text.indexOf("function " + name + "(");
  assert.notEqual(start, -1, "Missing function " + name);
  const opening = text.indexOf("{", start);
  let depth = 0;
  let quote = null;
  let escaped = false;
  for (let i = opening; i < text.length; i++) {
    const char = text[i];
    if (quote) {
      if (escaped) escaped = false;
      else if (char === "\\\\") escaped = true;
      else if (char === quote) quote = null;
      continue;
    }
    if (char === '"' || char === "'" || char === "`") {
      quote = char;
      continue;
    }
    if (char === "{") depth++;
    else if (char === "}") {
      depth--;
      if (depth === 0) return text.slice(start, i + 1);
    }
  }
  throw new Error("Could not extract function: " + name);
}

test("N3 feedback never substitutes an unrelated chapter explanation for the active question", () => {
  const context = vm.createContext({
    lang: () => "en",
    window: { N3_GENERATED_EXPLANATIONS_I18N: {} },
    tr: () => ({
      chapterExplanations: { "1": "Explanation belonging to another question" },
      genericExplanation: "A question-specific explanation is unavailable in this language."
    })
  });
  vm.runInContext(extractFunction(source, "localizedExplanation"), context);

  assert.equal(
    context.localizedExplanation({ block: "1", explanation: "Explication source", explanations: {} }),
    "A question-specific explanation is unavailable in this language."
  );
  assert.equal(
    context.localizedExplanation({
      block: "1",
      explanation: "Explication source",
      explanations: { en: "Explanation for this exact question" }
    }),
    "Explanation for this exact question"
  );
});
