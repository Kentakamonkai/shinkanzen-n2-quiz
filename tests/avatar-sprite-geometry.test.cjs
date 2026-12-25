const test = require("node:test");
const assert = require("node:assert/strict");
const { findFrameBoundaries, edgeContactRuns, hasSignificantEdgeContact } = require("../avatar-sprite-geometry.js");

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

test("isolated edge pixels and short decorative specks are not classified as clipped silhouettes", () => {
  const edges = {
    left: Uint8Array.from([0, 1, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]),
    right: new Uint8Array(16),
    top: new Uint8Array(24),
    bottom: new Uint8Array(24)
  };
  const runs = edgeContactRuns(edges);
  assert.equal(runs.left, 1);
  assert.equal(hasSignificantEdgeContact(runs, 8), false);
});

test("a continuous visible silhouette touching any crop edge is detected", () => {
  const edges = {
    left: Uint8Array.from({ length: 24 }, (_, index) => index >= 4 && index <= 18 ? 1 : 0),
    right: new Uint8Array(24),
    top: new Uint8Array(32),
    bottom: new Uint8Array(32)
  };
  const runs = edgeContactRuns(edges);
  assert.equal(runs.left, 15);
  assert.equal(hasSignificantEdgeContact(runs, 12), true);
});

test("edge contact detection checks all four directions", () => {
  for (const side of ["left", "right", "top", "bottom"]) {
    const edges = {
      left: new Uint8Array(24),
      right: new Uint8Array(24),
      top: new Uint8Array(32),
      bottom: new Uint8Array(32)
    };
    edges[side].fill(1, 5, 20);
    assert.equal(hasSignificantEdgeContact(edgeContactRuns(edges), 12), true, side);
  }
});

test("edge threshold is inclusive and can be tuned for thin but meaningful artwork", () => {
  const edges = {
    left: Uint8Array.from({ length: 20 }, (_, index) => index >= 3 && index <= 14 ? 1 : 0),
    right: new Uint8Array(20),
    top: new Uint8Array(20),
    bottom: new Uint8Array(20)
  };
  assert.equal(hasSignificantEdgeContact(edgeContactRuns(edges), 12), true);
  assert.equal(hasSignificantEdgeContact(edgeContactRuns(edges), 13), false);
});
