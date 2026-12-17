"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const { createQuestionListStore } = require("../question-lists.js");

function memoryStorage(initial = null) {
  const values = new Map();
  if (initial !== null) values.set("test-favorites", JSON.stringify(initial));
  return {
    getItem(key) { return values.has(key) ? values.get(key) : null; },
    setItem(key, value) { values.set(key, String(value)); },
    removeItem(key) { values.delete(key); }
  };
}

const question = { key:"n2:q1", subject:"grammar-n2", prompt:"Question", choices:["A","B"], correctAnswer:"A" };

test("a first visit creates an empty favorites library", () => {
  const storage=memoryStorage();
  const store=createQuestionListStore(storage,"test-favorites");
  assert.deepEqual(store.getState(),{version:2,favorites:[],collections:[]});
  assert.ok(storage.getItem("test-favorites"));
});

test("favorites are unique and can exist without a collection", () => {
  const store=createQuestionListStore(memoryStorage(),"test-favorites");
  assert.equal(store.addFavorite(question),true);
  assert.equal(store.addFavorite(question),false);
  assert.equal(store.getState().favorites.length,1);
  assert.equal(store.getState().collections.length,0);
});

test("saved favorites preserve source translation metadata across reloads", () => {
  const storage=memoryStorage();
  const sourceData={_sourceSubject:"grammar-n2",grammar:"ni_taishite",translationIndex:12,translations:{en:{prompt:"English prompt"}}};
  let store=createQuestionListStore(storage,"test-favorites");
  store.addFavorite({...question,sourceData});
  store=createQuestionListStore(storage,"test-favorites");
  assert.deepEqual(store.getState().favorites[0].sourceData,sourceData);
});

test("a favorite can belong to multiple collections and be removed independently", () => {
  const store=createQuestionListStore(memoryStorage(),"test-favorites");
  const grammar=store.createList("Grammaire");
  const exam=store.createList("Examen");
  store.addFavorite(question);
  assert.equal(store.addToCollection(grammar,question.key),true);
  assert.equal(store.addToCollection(exam,question.key),true);
  assert.equal(store.addToCollection(grammar,question.key),false);
  assert.equal(store.removeFromCollection(grammar,question.key),true);
  assert.equal(store.isFavorite(question.key),true);
  assert.deepEqual(store.getState().collections.find(x=>x.id===exam).questionKeys,[question.key]);
});

test("deleting a collection never deletes its favorite questions", () => {
  const store=createQuestionListStore(memoryStorage(),"test-favorites");
  const collection=store.createList("Kanji");
  store.addFavorite({...question,key:"kanji:1",subject:"kanji"});
  store.addToCollection(collection,"kanji:1");
  assert.equal(store.deleteList(collection),true);
  assert.equal(store.getState().favorites.length,1);
  assert.equal(store.getState().favorites[0].key,"kanji:1");
  assert.equal(store.getState().collections.length,0);
});

test("renaming, reloading and deleting preserve favorite data", () => {
  const storage=memoryStorage();
  let store=createQuestionListStore(storage,"test-favorites");
  const id=store.createList("À apprendre");
  store.addFavorite(question);
  store.addToCollection(id,question.key);
  assert.equal(store.renameList(id,"Grammaire"),true);
  store=createQuestionListStore(storage,"test-favorites");
  assert.equal(store.getState().collections[0].name,"Grammaire");
  assert.equal(store.getState().favorites[0].key,question.key);
  assert.equal(store.removeFavorite(question.key),true);
  assert.equal(store.getState().collections[0].questionKeys.length,0);
});

test("legacy question-list data migrates into favorites and collections without loss", () => {
  const legacy={
    version:1,
    lists:[
      {id:"list-default",name:"À revoir",questions:[question]},
      {id:"list-grammar",name:"Grammaire",questions:[question,{...question,key:"n2:q2",prompt:"Second"}]},
      {id:"list-kanji",name:"Kanji",questions:[{...question,key:"kanji:1",subject:"kanji"}]}
    ]
  };
  const storage=memoryStorage(legacy);
  const store=createQuestionListStore(storage,"test-favorites");
  const state=store.getState();
  assert.equal(state.version,2);
  assert.equal(state.favorites.length,3);
  assert.equal(state.collections.length,2);
  assert.deepEqual(state.collections.find(x=>x.id==="list-grammar").questionKeys,["n2:q1","n2:q2"]);
  assert.ok(state.collections.find(x=>x.id==="list-kanji").questionKeys.includes("kanji:1"));
  assert.equal(JSON.parse(storage.getItem("test-favorites")).version,2);
});

test("collection names are required, unique and limited to 60 characters", () => {
  const store=createQuestionListStore(memoryStorage(),"test-favorites");
  assert.equal(store.createList("   "),null);
  store.createList("X");
  assert.equal(store.createList(" x "),null);
  const id=store.createList("x".repeat(80));
  assert.equal(store.getState().collections.find(x=>x.id===id).name.length,60);
});
