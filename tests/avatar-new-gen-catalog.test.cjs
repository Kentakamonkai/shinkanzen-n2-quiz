"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const root = path.resolve(__dirname, "..");
const manifest = JSON.parse(fs.readFileSync(path.join(root, "assets/Avatars New Gen/avatar-catalog.new-gen.json"), "utf8"));

test("New Gen catalog registers 45 distinct designs with runtime enabled and no profile migration", () => {
  assert.equal(manifest.entries.length, 45);
  assert.equal(manifest.status, "runtime-enabled");
  assert.equal(manifest.legacyCompatibility.migrationApplied, false);
});

test("New Gen IDs are unique and isolated from legacy IDs 0–19", () => {
  const ids = manifest.entries.map(entry => entry.id);
  assert.equal(new Set(ids).size, 45);
  assert.ok(ids.every(id => id >= 100 && id <= 144));
  assert.deepEqual(manifest.legacyCompatibility.reservedNumericIds, [0, 19]);
});

test("Every registered character has six real, ordered expression assets", () => {
  const expected = ["neutral", "happy", "surprised", "sad", "angry", "cheering"];
  for (const entry of manifest.entries) {
    assert.deepEqual(entry.expressions.map(expression => expression.id), expected, entry.key);
    assert.ok(fs.existsSync(path.join(root, entry.asset)), entry.asset);
    for (const expression of entry.expressions) {
      if (expression.source === "standalone-pose") {
        assert.ok(fs.existsSync(path.join(root, expression.asset)), expression.asset);
      }
    }
  }
});


test("Every New Gen neutral portrait has a reviewed crop inside its source PNG", () => {
  assert.equal(manifest.portraitCropMetadata.sourceExpression, "neutral");
  assert.equal(manifest.portraitCropMetadata.coordinateSystem, "source-pixels");
  for (const entry of manifest.entries) {
    const png = fs.readFileSync(path.join(root, entry.asset));
    const sourceWidth = png.readUInt32BE(16);
    const sourceHeight = png.readUInt32BE(20);
    const crop = entry.portraitCrop;
    assert.equal(crop.expression, "neutral", entry.key);
    for (const key of ["x", "y", "width", "height"]) assert.ok(Number.isInteger(crop[key]), entry.key + " " + key);
    assert.ok(crop.x >= 0 && crop.y >= 0 && crop.width > 0 && crop.height > 0, entry.key);
    assert.ok(crop.x + crop.width <= sourceWidth, entry.key + " crop width");
    assert.ok(crop.y + crop.height <= sourceHeight, entry.key + " crop height");
  }
});

test("Every avatar has five or six sheet expressions and a separate sixth pose when needed", () => {
  for (const entry of manifest.entries) {
    const sheet = entry.expressions.filter(expression => expression.source === "sprite-sheet");
    const standalone = entry.expressions.filter(expression => expression.source === "standalone-pose");
    assert.ok([5, 6].includes(sheet.length), entry.key + " sprite-sheet expression count");
    assert.equal(sheet.length + standalone.length, 6, entry.key);
    assert.equal(standalone.length, sheet.length === 5 ? 1 : 0, entry.key);
    assert.deepEqual(sheet.map(expression => expression.visualOrder), sheet.map((_, index) => index), entry.key);
  }
});

test("Robot uses five source-sheet poses and its isolated sixth pose", () => {
  const robot = manifest.entries.find(entry => entry.key === "robot");
  assert.ok(robot);
  assert.equal(robot.expressions.filter(expression => expression.source === "sprite-sheet").length, 5);
  assert.equal(robot.expressions.find(expression => expression.id === "cheering").source, "standalone-pose");
});

test("Every avatar has five or six sheet expressions and a separate sixth pose when needed", () => {
  for (const entry of manifest.entries) {
    const sheet = entry.expressions.filter(expression => expression.source === "sprite-sheet");
    const standalone = entry.expressions.filter(expression => expression.source === "standalone-pose");
    assert.ok([5, 6].includes(sheet.length), entry.key + " sprite-sheet expression count");
    assert.equal(sheet.length + standalone.length, 6, entry.key);
    assert.equal(standalone.length, sheet.length === 5 ? 1 : 0, entry.key);
    assert.deepEqual(sheet.map(expression => expression.visualOrder), sheet.map((_, index) => index), entry.key);
  }
});

test("Robot uses five source-sheet poses and its isolated sixth pose", () => {
  const robot = manifest.entries.find(entry => entry.key === "robot");
  assert.ok(robot);
  assert.equal(robot.expressions.filter(expression => expression.source === "sprite-sheet").length, 5);
  assert.equal(robot.expressions.find(expression => expression.id === "cheering").source, "standalone-pose");
});
