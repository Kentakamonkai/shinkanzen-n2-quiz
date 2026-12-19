"use strict";
const fs = require("node:fs");
const path = require("node:path");

const root = path.resolve(__dirname, "..");
const manifestPath = path.join(root, "assets", "Avatars New Gen", "avatar-catalog.new-gen.json");
const manifest = JSON.parse(fs.readFileSync(manifestPath, "utf8"));
const failures = [];
const fail = (message) => failures.push(message);

if (manifest.schemaVersion !== 1) fail("Unsupported schemaVersion.");
if (manifest.catalogId !== "new-gen") fail("Unexpected catalogId.");
if (manifest.catalogVersion !== "2026-12-new-gen-v1") fail("Unexpected catalogVersion.");
if (manifest.status !== "runtime-enabled") fail("Catalog must be runtime-enabled after the avatar runtime integration.");
if (!Array.isArray(manifest.entries) || manifest.entries.length !== 45) fail("Expected exactly 45 New Gen character entries.");

const ids = new Set();
const keys = new Set();
const expectedExpressions = ["neutral", "happy", "surprised", "sad", "angry", "cheering"];
for (const entry of manifest.entries || []) {
  if (!Number.isInteger(entry.id) || entry.id < 100 || entry.id > 144) fail(`Invalid reserved New Gen ID: ${entry.id}`);
  if (ids.has(entry.id)) fail(`Duplicate numeric ID: ${entry.id}`);
  ids.add(entry.id);
  if (!entry.key || keys.has(entry.key)) fail(`Missing or duplicate key: ${entry.key}`);
  keys.add(entry.key);
  if (entry.assetType !== "expression-sprite-sheet" || entry.poseCount !== 6) fail(`Unexpected source metadata for ${entry.key}`);
  const assetPath = path.join(root, entry.asset);
  if (!fs.existsSync(assetPath)) fail(`Missing sprite sheet for ${entry.key}: ${entry.asset}`);
  else {
    const png = fs.readFileSync(assetPath);
    const sourceWidth = png.readUInt32BE(16);
    const sourceHeight = png.readUInt32BE(20);
    const crop = entry.portraitCrop;
    if (!crop || crop.expression !== "neutral" || ![crop.x,crop.y,crop.width,crop.height].every(Number.isInteger)) {
      fail(`Missing or invalid neutral portrait crop for ${entry.key}`);
    } else if (crop.x < 0 || crop.y < 0 || crop.width < 1 || crop.height < 1 ||
      crop.x + crop.width > sourceWidth || crop.y + crop.height > sourceHeight) {
      fail(`Neutral portrait crop exceeds source bounds for ${entry.key}`);
    }
  }
  const expressionIds = (entry.expressions || []).map(item => item.id);
  if (JSON.stringify(expressionIds) !== JSON.stringify(expectedExpressions)) fail(`Expression sequence mismatch for ${entry.key}`);
  for (const expression of entry.expressions || []) {
    if (expression.source === "standalone-pose" && !fs.existsSync(path.join(root, expression.asset || ""))) {
      fail(`Missing standalone pose for ${entry.key}: ${expression.asset}`);
    }
    if (expression.source === "sprite-sheet" && !Number.isInteger(expression.visualOrder)) {
      fail(`Missing visual order for ${entry.key}/${expression.id}`);
    }
  }
}
if (ids.size !== 45) fail("Numeric IDs must be unique across all 45 entries.");
if (manifest.legacyCompatibility?.reservedNumericIds?.[0] !== 0 || manifest.legacyCompatibility?.reservedNumericIds?.[1] !== 19) fail("Legacy numeric ID range was changed.");
if (manifest.legacyCompatibility?.migrationApplied !== false) fail("Catalog registration must not claim a player migration.");

if (failures.length) {
  console.error(failures.map(item => `- ${item}`).join("\n"));
  process.exitCode = 1;
} else {
  console.log("Avatar New Gen catalog valid: 45 unique designs, six declared poses each, reviewed neutral portrait crops in bounds, legacy IDs preserved.");
}
