"use strict";
const fs = require("node:fs");
const path = require("node:path");
const {
  EXPECTED,
  hash64,
  loadSources
} = require("./build-theme-betsu-canonical.cjs");

const ROOT = path.resolve(__dirname, "..");
const CANONICAL_PATH = path.join(ROOT, "data", "kotoba-theme-betsu.v1.json");

function answerText(record) {
  if (record.kind === "text") return record.answer && record.answer.text;
  const choice = (record.choices || []).find(item => item.id === record.answer?.choiceId);
  return choice && choice.text;
}

function signatureForRecord(record) {
  const answer = answerText(record);
  if (typeof answer !== "string" || !answer) throw new Error("Missing canonical answer for " + record.id);
  if (record.themeCategory === "vocabulary") {
    return JSON.stringify(["vocabulary", record.chapter, record.term, record.source?.prompt, answer]);
  }
  if (record.themeCategory === "grammar") {
    return JSON.stringify(["grammar", record.chapter, record.grammarName, record.source?.explanation, answer]);
  }
  if (record.themeCategory === "kanji") {
    return JSON.stringify(["kanji", record.chapter, record.word, record.reading, record.group]);
  }
  throw new Error("Unknown theme category for " + record.id);
}

function runtimeQuestionKey(category, question) {
  const raw = [category, question.chapter, question.prompt, question.answer, question.term, question.grammarName].join("|");
  let hash = 0;
  for (let i = 0; i < raw.length; i++) hash = ((hash << 5) - hash + raw.charCodeAt(i)) | 0;
  return "theme-" + category + "-" + question.chapter + "-" + Math.abs(hash).toString(36);
}

function buildExpectedSources(sources) {
  const { data, usageSentences, gapTargets } = sources;
  const expected = [];
  // theme-betsu-chapters-6-7.js appends its rows to THEME_BETSU_DATA
  // while loadSources evaluates it. Do not append chapter arrays a second time.
  const vocabulary = data.vocabulary;
  const grammar = data.grammar;
  const kanji = data.kanji;
  const vocabularyAnswers = vocabulary.map(row =>
    row[1] === "それほど～ない" ? "それほど" : String(row[1]).replace(/^～/, "")
  );

  vocabulary.forEach((row, index) => {
    const [chapter, term, reading, meaning] = row;
    const prompt = usageSentences[term];
    const answer = vocabularyAnswers[index];
    if (typeof prompt !== "string" || !prompt.trim()) throw new Error("Missing vocabulary usage sentence: " + term);
    const signature = JSON.stringify(["vocabulary", chapter, term, prompt, answer]);
    const legacyVocabularyAnswers = data.vocabulary.slice(0, 109).map(row =>
      row[1] === "それほど～ない" ? "それほど" : String(row[1]).replace(/^～/, "")
    );
    const candidatePool = index < legacyVocabularyAnswers.length ? legacyVocabularyAnswers : vocabularyAnswers;
    const candidates = candidatePool.filter((_, candidateIndex) => candidateIndex !== index);
    expected.push({
      category: "vocabulary", chapter, signature,
      sourceId: "vocabulary-" + chapter + "-" + (index + 1),
      sourceFile: chapter > 5 ? "theme-betsu-data.js + theme-betsu.js + theme-betsu-chapters-6-7.js" : "theme-betsu-data.js + theme-betsu.js",
      prompt, answer, candidates, term, reading: reading || "",
      french: meaning, runtimeCategory: "vocab",
      runtimeQuestion: { chapter, prompt, answer, term, grammarName: "" }
    });
  });

  grammar.forEach((row, rowIndex) => {
    const [chapter, grammarName, meaning, form, examples] = row;
    const targets = gapTargets[grammarName] || [];
    const usable = examples.map((sentence, index) => ({ sentence, target: targets[index] || "" }))
      .filter(item => item.target && item.sentence.includes(item.target));
    usable.forEach((item, exampleIndex) => {
      const signature = JSON.stringify(["grammar", chapter, grammarName, item.sentence, item.target]);
      const candidateGrammar = rowIndex < 21 ? grammar.slice(0, 21) : grammar;
      const candidates = candidateGrammar
        .filter(other => other !== row)
        .flatMap(other => gapTargets[other[1]] || []);
      const prompt = item.sentence.replace(item.target, "（　）");
      expected.push({
        category: "grammar", chapter, signature,
        sourceId: "grammar-" + chapter + "-" + (rowIndex + 1) + "-example-" + (exampleIndex + 1),
        sourceFile: chapter > 5 ? "theme-betsu-data.js + theme-betsu.js + theme-betsu-chapters-6-7.js" : "theme-betsu-data.js + theme-betsu.js",
        prompt, answer: item.target, candidates,
        grammarName, meaning, form, example: item.sentence,
        runtimeCategory: "grammar",
        runtimeQuestion: { chapter, prompt, answer: item.target, term: "", grammarName }
      });
    });
  });

  kanji.forEach((row, index) => {
    const [chapter, word, reading, group] = row;
    const signature = JSON.stringify(["kanji", chapter, word, reading, group]);
    expected.push({
      category: "kanji", chapter, signature,
      sourceId: "kanji-" + chapter + "-" + (index + 1),
      sourceFile: chapter > 5 ? "theme-betsu-data.js + theme-betsu-chapters-6-7.js" : "theme-betsu-data.js",
      prompt: word, answer: reading, word, reading, group,
      runtimeCategory: "kanji",
      runtimeQuestion: { chapter, prompt: word, answer: reading, term: "", grammarName: "" }
    });
  });

  return expected;
}

function auditThemeBetsuIdentity(options = {}) {
  const sources = options.sources || loadSources();
  const records = options.records || JSON.parse(fs.readFileSync(CANONICAL_PATH, "utf8"));
  if (!Array.isArray(records) || records.length !== EXPECTED.total) {
    throw new Error("Expected exactly " + EXPECTED.total + " canonical theme-betsu records");
  }

  const expected = buildExpectedSources(sources);
  if (expected.length !== EXPECTED.total) throw new Error("Expected source inventory does not equal " + EXPECTED.total);
  const expectedBySignature = new Map();
  for (const item of expected) {
    if (expectedBySignature.has(item.signature)) throw new Error("Duplicate source identity: " + item.signature);
    expectedBySignature.set(item.signature, item);
  }

  const actualBySignature = new Map();
  const ids = new Set();
  const hashOwners = new Map();
  for (const record of records) {
    if (!record || typeof record !== "object") throw new Error("Malformed canonical record");
    if (typeof record.id !== "string" || !record.id || ids.has(record.id)) {
      throw new Error("Missing or duplicate canonical ID: " + String(record.id));
    }
    ids.add(record.id);
    const signature = signatureForRecord(record);
    if (actualBySignature.has(signature)) throw new Error("Duplicate canonical signature: " + signature);
    actualBySignature.set(signature, record);
    const hash = hash64(signature);
    const previous = hashOwners.get(hash);
    if (previous && previous !== signature) throw new Error("64-bit content hash collision: " + hash);
    hashOwners.set(hash, signature);
    const expectedId = "theme-" + record.themeCategory + "-ch" + record.chapter + "-" + hash;
    if (record.id !== expectedId) throw new Error("Canonical ID does not match exact content signature: " + record.id);
  }

  if (actualBySignature.size !== expectedBySignature.size) throw new Error("Source/canonical signature counts differ");
  const runtimeKeys = new Map();
  const mappings = [];
  const counts = { vocabulary: 0, grammar: 0, kanji: 0 };
  let frenchCount = 0;
  const frenchGlossSources = new Set();

  for (const [signature, source] of expectedBySignature) {
    const record = actualBySignature.get(signature);
    if (!record) throw new Error("Missing canonical record for source signature: " + signature);
    counts[source.category]++;

    if (record.module !== "テーマ別" || record.category !== source.category ||
        record.themeCategory !== source.category || record.chapter !== source.chapter ||
        record.status !== "draft" || record.source?.language !== "ja" ||
        record.source?.prompt !== source.prompt) {
      throw new Error("Canonical source/module metadata mismatch: " + record.id);
    }
    if (record.provenance?.sourceId !== source.sourceId ||
        record.provenance?.sourceFile !== source.sourceFile) {
      throw new Error("Canonical provenance mismatch: " + record.id);
    }

    if (source.category === "vocabulary") {
      if (record.kind !== "choice" || record.term !== source.term ||
          (record.reading || "") !== source.reading ||
          answerText(record) !== source.answer ||
          record.translations?.fr?.definition !== source.french ||
          record.translations?.fr?.status !== "needs_review") {
        throw new Error("Vocabulary source/answer/translation mismatch: " + record.id);
      }
      frenchCount++;
      frenchGlossSources.add("vocabulary|" + source.chapter + "|" + source.term);
      const choices = record.choices || [];
      if (choices.length !== 4 || new Set(choices.map(choice => choice.text)).size !== 4 ||
          new Set(choices.map(choice => choice.id)).size !== 4 ||
          !choices.some(choice => choice.id === record.answer.choiceId && choice.text === source.answer)) {
        throw new Error("Invalid vocabulary choice/answer association: " + record.id);
      }
      for (const choice of choices) {
        if (choice.text !== source.answer && !source.candidates.includes(choice.text)) {
          throw new Error("Vocabulary distractor is outside the legacy candidate pool: " + record.id);
        }
      }
    } else if (source.category === "grammar") {
      if (record.kind !== "choice" || record.grammarName !== source.grammarName ||
          record.form !== source.form || record.source?.explanation !== source.example ||
          answerText(record) !== source.answer ||
          record.translations?.fr?.definition !== source.meaning ||
          record.translations?.fr?.status !== "needs_review") {
        throw new Error("Grammar source/answer/translation mismatch: " + record.id);
      }
      frenchCount++;
      frenchGlossSources.add("grammar|" + source.chapter + "|" + source.grammarName);
      const choices = record.choices || [];
      if (choices.length !== 4 || new Set(choices.map(choice => choice.text)).size !== 4 ||
          new Set(choices.map(choice => choice.id)).size !== 4 ||
          !choices.some(choice => choice.id === record.answer.choiceId && choice.text === source.answer)) {
        throw new Error("Invalid grammar choice/answer association: " + record.id);
      }
      for (const choice of choices) {
        if (choice.text !== source.answer && !source.candidates.includes(choice.text)) {
          throw new Error("Grammar distractor is outside the legacy candidate pool: " + record.id);
        }
      }
    } else {
      if (record.kind !== "text" || record.word !== source.word ||
          record.reading !== source.reading || record.group !== source.group ||
          record.answer?.text !== source.answer ||
          Object.keys(record.translations || {}).length !== 0) {
        throw new Error("Kanji word/reading/group mismatch or invented translation: " + record.id);
      }
    }

    const runtimeKey = runtimeQuestionKey(source.runtimeCategory, source.runtimeQuestion);
    const runtimeEntry = runtimeKeys.get(runtimeKey) || [];
    runtimeEntry.push({ signature, category: source.category, chapter: source.chapter,
      prompt: source.prompt, answer: source.answer, group: source.group || null, canonicalId: record.id });
    runtimeKeys.set(runtimeKey, runtimeEntry);
    mappings.push({ signature, canonicalId: record.id, sourceId: source.sourceId });
  }

  for (const signature of actualBySignature.keys()) {
    if (!expectedBySignature.has(signature)) throw new Error("Unexpected canonical record: " + signature);
  }

  const runtimeKeyCollisions = [...runtimeKeys.entries()]
    .filter(([, entries]) => entries.length > 1)
    .map(([key, entries]) => ({ key, entries }))
    .sort((a, b) => a.key.localeCompare(b.key));

  if (counts.vocabulary !== 179 || counts.grammar !== 73 || counts.kanji !== 129 ||
      frenchCount !== 252 || frenchGlossSources.size !== 210 || mappings.length !== EXPECTED.total) {
    throw new Error("Theme-betsu identity inventory/translation coverage mismatch: " + JSON.stringify({counts,frenchCount,frenchGlossSources:frenchGlossSources.size,mappings:mappings.length,expected:{...EXPECTED,frenchSourceGlosses:210}}));
  }

  return {
    total: mappings.length,
    counts,
    frenchNeedsReviewQuestions: frenchCount,
    frenchSourceGlosses: frenchGlossSources.size,
    kanjiWithoutTranslations: counts.kanji,
    mappings,
    runtimeKeyCollisions
  };
}

if (require.main === module) {
  const report = auditThemeBetsuIdentity();
  process.stdout.write(JSON.stringify({
    total: report.total,
    counts: report.counts,
    frenchNeedsReviewQuestions: report.frenchNeedsReviewQuestions,
    frenchSourceGlosses: report.frenchSourceGlosses,
    kanjiWithoutTranslations: report.kanjiWithoutTranslations,
    runtimeKeyCollisionCount: report.runtimeKeyCollisions.length,
    runtimeKeyCollisions: report.runtimeKeyCollisions
  }, null, 2) + "\n");
}

module.exports = {
  answerText,
  signatureForRecord,
  runtimeQuestionKey,
  buildExpectedSources,
  auditThemeBetsuIdentity
};
