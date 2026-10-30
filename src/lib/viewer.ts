export function wrapFrame(index: number, count: number): number {
  if (!Number.isFinite(index) || !Number.isInteger(count) || count < 2)
    return 0;
  return ((Math.round(index) % count) + count) % count;
}
export function frameFromDrag(
  start: number,
  deltaX: number,
  width: number,
  count: number,
): number {
  if (!Number.isFinite(width) || width <= 0 || !Number.isFinite(deltaX))
    return wrapFrame(start, count);
  return wrapFrame(start - (deltaX / width) * count, count);
}
export type Camera = { position: number[]; target: number[] };
export function scaledCamera(camera: Camera, factor: number): Camera {
  const amount = Number.isFinite(factor) && factor > 0 ? factor : 1;
  return {
    target: [...camera.target],
    position: camera.position.map(
      (value, i) => camera.target[i] + (value - camera.target[i]) * amount,
    ),
  };
}

/** Orbit the actual camera around its target's vertical Y axis. */
export function orbitCamera(camera: Camera, radians: number): Camera {
  const angle = Number.isFinite(radians) ? radians : 0;
  const x = camera.position[0] - camera.target[0];
  const z = camera.position[2] - camera.target[2];
  const cosine = Math.cos(angle),
    sine = Math.sin(angle);
  return {
    target: [...camera.target],
    position: [
      camera.target[0] + x * cosine + z * sine,
      camera.position[1],
      camera.target[2] - x * sine + z * cosine,
    ],
  };
}
