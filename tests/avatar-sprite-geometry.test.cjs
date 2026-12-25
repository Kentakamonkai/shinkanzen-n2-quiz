const test = require("node:test");
const assert = require("node:assert/strict");
const { findFrameBoundaries, applyBoundaryOffsets } = require("../avatar-sprite-geometry.js");

test("sprite boundaries are centered in transparent gutters instead of using the gutter's first edge", () => {
  const width = 600;
  const height = 100;
  const occupancy = new Uint32Array(width);
  occupancy.fill(height);
  for (let x = 180; x < 220; x++) occupancy[x] = 0;
  for (let x = 380; x < 420; x++) occupancy[x] = 0;

  assert.deepEqual(findFrameBoundaries(occupancy, height, 3), [0, 200, 400, 600]);
});

test("asymmetric gutters use their midpoint so neither neighboring pose is favored", () => {
  const width = 600;
  const height = 100;
  const occupancy = new Uint32Array(width);
  occupancy.fill(height);
  for (let x = 185; x < 216; x++) occupancy[x] = 0;
  for (let x = 389; x < 414; x++) occupancy[x] = 0;

  assert.deepEqual(findFrameBoundaries(occupancy, height, 3), [0, 200, 401, 600]);
});

test("opaque or overlapping sheets fall back to stable nominal boundaries", () => {
  const occupancy = new Uint32Array(600);
  occupancy.fill(100);
  assert.deepEqual(findFrameBoundaries(occupancy, 100, 3), [0, 200, 400, 600]);
});

test("invalid geometry returns no guessed frame boundaries", () => {
  assert.deepEqual(findFrameBoundaries(new Uint32Array(0), 100, 3), []);
  assert.deepEqual(findFrameBoundaries(new Uint32Array(20), 100, 0), []);
});

test("per-avatar boundary calibration shifts only the declared sprite boundary", () => {
  const detected = [0, 228, 448, 672, 896, 1120, 1344];
  assert.deepEqual(
    applyBoundaryOffsets(detected, {"1": -8}),
    [0, 220, 448, 672, 896, 1120, 1344]
  );
});

test("invalid or crossing boundary offsets are ignored", () => {
  assert.deepEqual(
    applyBoundaryOffsets([0, 10, 20], {"1": -20, "2": 2, "not-an-index": 4}),
    [0, 10, 20]
  );
});
