import test from "node:test";
import assert from "node:assert/strict";
import {
  frameFromDrag,
  orbitCamera,
  scaledCamera,
  wrapFrame,
} from "../src/lib/viewer.ts";
test("360 frame indices wrap across the seam in either direction", () => {
  assert.equal(wrapFrame(-1, 36), 35);
  assert.equal(wrapFrame(36, 36), 0);
  assert.equal(wrapFrame(73, 36), 1);
  assert.equal(wrapFrame(NaN, 36), 0);
  assert.equal(wrapFrame(5, 0), 0);
});
test("a viewport width drag makes one full turn at any display size", () => {
  assert.equal(frameFromDrag(4, 390, 390, 36), 4);
  assert.equal(frameFromDrag(0, 195, 390, 36), 18);
  assert.equal(frameFromDrag(0, -195, 390, 36), 18);
  assert.equal(frameFromDrag(3, 10, 0, 36), 3);
});
test("3D zoom preserves the target and moves along the current camera ray", () => {
  const camera = { position: [10, 4, 8], target: [2, 2, 2] };
  assert.deepEqual(scaledCamera(camera, 0.5), {
    position: [6, 3, 5],
    target: [2, 2, 2],
  });
  assert.deepEqual(camera, { position: [10, 4, 8], target: [2, 2, 2] });
});

test("camera orbit preserves elevation, radius and target through a full turn", () => {
  const camera = { position: [5, 7, 2], target: [2, 3, 2] };
  const quarter = orbitCamera(camera, Math.PI / 2);
  assert.ok(Math.abs(quarter.position[0] - 2) < 1e-10);
  assert.equal(quarter.position[1], 7);
  assert.ok(Math.abs(quarter.position[2] + 1) < 1e-10);
  assert.deepEqual(quarter.target, camera.target);
  const full = orbitCamera(camera, Math.PI * 2);
  camera.position.forEach((value, i) =>
    assert.ok(Math.abs(full.position[i] - value) < 1e-10),
  );
  assert.deepEqual(orbitCamera(camera, NaN), camera);
  assert.deepEqual(camera, { position: [5, 7, 2], target: [2, 3, 2] });
});
