"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const { createQuestionListStore } = require("../question-lists.js");

function memoryStorage() {
  const values = new Map();
  return {
    getItem(key) { return values.has(key) ? values.get(key) : null; },
    setItem(key, value) { values.set(key, String(value)); },
    removeItem(key) { values.delete(key); }
  };
}

test("a first visit creates a default review list and persists it", () => {
  const storage = memoryStorage();
  const store = createQuestionListStore(storage, "test-lists");
  const state = store.getState();
  assert.equal(state.lists.length, 1);
  assert.equal(state.lists[0].name, "À revoir");
  assert.ok(storage.getItem("test-lists"));
});

test("users can create distinct lists and duplicate names are rejected", () => {
  const store = createQuestionListStore(memoryStorage(), "test-lists");
  const first = store.createList("Grammaire");
  const second = store.createList("Kanji");
  assert.ok(first);
  assert.ok(second);
  assert.notEqual(first, second);
  assert.equal(store.createList(" grammaire "), null);
});

test("questions can be added to multiple lists without duplicates and removed independently", () => {
  const store = createQuestionListStore(memoryStorage(), "test-lists");
  const state = store.getState();
  const defaultId = state.lists[0].id;
  const secondId = store.createList("Vocabulaire");
  const question = { key: "n2:q1", subject: "grammar-n2", prompt: "Question", choices: ["A", "B"], correctAnswer: "A" };
  assert.equal(store.addQuestion(defaultId, question), true);
  assert.equal(store.addQuestion(defaultId, question), false);
  assert.equal(store.addQuestion(secondId, question), true);
  assert.equal(store.getState().lists.find(list => list.id === defaultId).questions.length, 1);
  assert.equal(store.getState().lists.find(list => list.id === secondId).questions.length, 1);
  assert.equal(store.removeQuestion(defaultId, question.key), true);
  assert.equal(store.getState().lists.find(list => list.id === defaultId).questions.length, 0);
  assert.equal(store.getState().lists.find(list => list.id === secondId).questions.length, 1);
});

test("renaming, deleting and reloading lists preserve the remaining saved data", () => {
  const storage = memoryStorage();
  let store = createQuestionListStore(storage, "test-lists");
  const firstId = store.getState().lists[0].id;
  const secondId = store.createList("À apprendre");
  store.addQuestion(secondId, { key: "kanji:1", prompt: "漢字", correctAnswer: "かんじ" });
  assert.equal(store.renameList(secondId, "Kanji"), true);
  assert.equal(store.deleteList(firstId), true);
  store = createQuestionListStore(storage, "test-lists");
  const state = store.getState();
  assert.equal(state.lists.length, 1);
  assert.equal(state.lists[0].name, "Kanji");
  assert.equal(state.lists[0].questions[0].key, "kanji:1");
});

test("list names are required and limited to 60 characters", () => {
  const store = createQuestionListStore(memoryStorage(), "test-lists");
  assert.equal(store.createList("   "), null);
  const id = store.createList("x".repeat(80));
  assert.equal(store.getState().lists.find(list => list.id === id).name.length, 60);
});
