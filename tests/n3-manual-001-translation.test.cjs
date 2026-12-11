"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const root = path.join(__dirname, "..");
const context = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(root, "n3-manual-prompt-translations-fr.js"), "utf8"), context);
const canonical = JSON.parse(fs.readFileSync(path.join(root, "data", "kotoba-n3.v1.json"), "utf8"));

test("N3 manual 001 French prompt translates 忘れないうちに as before forgetting", () => {
  const expected = "Avant d’oublier, mieux vaut noter ce que j’ai entendu.";
  assert.equal(context.window.N3_MANUAL_PROMPT_TRANSLATIONS_FR["n3-manual-001"], expected);
  assert.equal(canonical.find(question => question.id === "n3-manual-001").translations.fr.prompt, expected);
});

test("N3 manual 015 French prompt preserves the 見れば見るほど comparison", () => {
  const expected = "Ce tableau n’est pas un original, mais plus on le regarde, plus il semble authentique.";
  assert.equal(context.window.N3_MANUAL_PROMPT_TRANSLATIONS_FR["n3-manual-015"], expected);
  assert.equal(canonical.find(question => question.id === "n3-manual-015").translations.fr.prompt, expected);
});

test("N3 manual 022 French prompt preserves the meaning of 確かめる", () => {
  const expected = "Je ne peux rien répondre tant que je ne l’ai pas vérifié de mes propres yeux.";
  assert.equal(context.window.N3_MANUAL_PROMPT_TRANSLATIONS_FR["n3-manual-022"], expected);
  assert.equal(canonical.find(question => question.id === "n3-manual-022").translations.fr.prompt, expected);
});

test("N3 manual 026 French prompt preserves the repeated comparison ～ば～ほど", () => {
  const expected = "Plus on monte le chemin de montagne, plus le paysage s’étend devant nous.";
  assert.equal(context.window.N3_MANUAL_PROMPT_TRANSLATIONS_FR["n3-manual-026"], expected);
  assert.equal(canonical.find(question => question.id === "n3-manual-026").translations.fr.prompt, expected);
});

test("N3 manual 054 French prompt preserves the contrast in というより", () => {
  const expected = "Gagner de l’argent par une telle méthode me semble plus malhonnête qu’intelligent.";
  assert.equal(context.window.N3_MANUAL_PROMPT_TRANSLATIONS_FR["n3-manual-054"], expected);
  assert.equal(canonical.find(question => question.id === "n3-manual-054").translations.fr.prompt, expected);
});

test("N3 manual 056 French prompt identifies 台風15号 as typhoon number 15", () => {
  const expected = "À cause du typhon n° 15 du mois dernier, ( ).";
  assert.equal(context.window.N3_MANUAL_PROMPT_TRANSLATIONS_FR["n3-manual-056"], expected);
  assert.equal(canonical.find(question => question.id === "n3-manual-056").translations.fr.prompt, expected);
});

test("N3 manual 074 French prompt preserves the salary condition", () => {
  const expected = "Êtes-vous prêt à faire n’importe quel travail du moment que le salaire est élevé ?";
  assert.equal(context.window.N3_MANUAL_PROMPT_TRANSLATIONS_FR["n3-manual-074"], expected);
  assert.equal(canonical.find(question => question.id === "n3-manual-074").translations.fr.prompt, expected);
});

test("N3 manual 082 French prompt identifies the teacher as the source", () => {
  const expected = "D’après les explications du professeur, le mot « zubon » vient du français.";
  assert.equal(context.window.N3_MANUAL_PROMPT_TRANSLATIONS_FR["n3-manual-082"], expected);
  assert.equal(canonical.find(question => question.id === "n3-manual-082").translations.fr.prompt, expected);
});

test("N3 manual 101 French prompt preserves the source meaning", () => {
  const expected = "Professeur : « Le bus que vous prendrez demain partira de la place située devant la gare à 8 heures. Ne vous trompez ni d’endroit ni d’heure. »";
  assert.equal(context.window.N3_MANUAL_PROMPT_TRANSLATIONS_FR["n3-manual-101"], expected);
  assert.equal(canonical.find(question => question.id === "n3-manual-101").translations.fr.prompt, expected);
});

test("N3 manual 106 French prompt preserves the source meaning", () => {
  const expected = "Puisque même les professionnels n’y arrivent pas bien, moi, je ne peux certainement pas ( ).";
  assert.equal(context.window.N3_MANUAL_PROMPT_TRANSLATIONS_FR["n3-manual-106"], expected);
  assert.equal(canonical.find(question => question.id === "n3-manual-106").translations.fr.prompt, expected);
});

test("N3 manual 107 French prompt preserves the source meaning", () => {
  const expected = "Akemi ne peut pas avoir ( ) cette année. Il y a dix ans, elle était déjà au collège.";
  assert.equal(context.window.N3_MANUAL_PROMPT_TRANSLATIONS_FR["n3-manual-107"], expected);
  assert.equal(canonical.find(question => question.id === "n3-manual-107").translations.fr.prompt, expected);
});

test("N3 manual 002 French prompt reads naturally and preserves the source meaning", () => {
  const expected = "Pendant que j’étais distrait par autre chose, le temps de manger a fini par passer.";
  assert.equal(context.window.N3_MANUAL_PROMPT_TRANSLATIONS_FR["n3-manual-002"], expected);
  assert.equal(canonical.find(question => question.id === "n3-manual-002").translations.fr.prompt, expected);
});

test("N3 manual 003 French prompt reads naturally and preserves the source meaning", () => {
  const expected = "Le livreur semble être arrivé pendant que je prenais un bain.";
  assert.equal(context.window.N3_MANUAL_PROMPT_TRANSLATIONS_FR["n3-manual-003"], expected);
  assert.equal(canonical.find(question => question.id === "n3-manual-003").translations.fr.prompt, expected);
});

test("N3 manual 004 French prompt reads naturally and preserves the source meaning", () => {
  const expected = "Je suis resté chez un ami américain pendant les vacances d’été.";
  assert.equal(context.window.N3_MANUAL_PROMPT_TRANSLATIONS_FR["n3-manual-004"], expected);
  assert.equal(canonical.find(question => question.id === "n3-manual-004").translations.fr.prompt, expected);
});

test("N3 manual 005 French prompt reads naturally and preserves the source meaning", () => {
  const expected = "Si je ne me lève pas à quatre heures, je n’arriverai pas à temps pour l’avion.";
  assert.equal(context.window.N3_MANUAL_PROMPT_TRANSLATIONS_FR["n3-manual-005"], expected);
  assert.equal(canonical.find(question => question.id === "n3-manual-005").translations.fr.prompt, expected);
});

test("N3 manual 016 French prompt reads naturally and preserves the source meaning", () => {
  const expected = "Pour le sashimi, plus il est frais, meilleur c’est.";
  assert.equal(context.window.N3_MANUAL_PROMPT_TRANSLATIONS_FR["n3-manual-016"], expected);
  assert.equal(canonical.find(question => question.id === "n3-manual-016").translations.fr.prompt, expected);
});

test("N3 manual 017 French prompt reads naturally and preserves the source meaning", () => {
  const expected = "M. Kan sait bien chanter tout en jouant du piano.";
  assert.equal(context.window.N3_MANUAL_PROMPT_TRANSLATIONS_FR["n3-manual-017"], expected);
  assert.equal(canonical.find(question => question.id === "n3-manual-017").translations.fr.prompt, expected);
});

test("N3 manual 045 French prompt preserves the reciprocal schedule", () => {
  const expected = "Je me couche tôt le soir et, en contrepartie, je me lève tôt le matin pour étudier.";
  assert.equal(context.window.N3_MANUAL_PROMPT_TRANSLATIONS_FR["n3-manual-045"], expected);
  assert.equal(canonical.find(question => question.id === "n3-manual-045").translations.fr.prompt, expected);
});
