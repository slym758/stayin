/** Small 2D math helpers shared by the canvas engine. Pure, no DOM. */

export interface Vec {
  x: number;
  y: number;
}

export interface Box {
  x: number;
  y: number;
  w: number;
  h: number;
}

export const vec = (x: number, y: number): Vec => ({ x, y });
export const add = (a: Vec, b: Vec): Vec => ({ x: a.x + b.x, y: a.y + b.y });
export const sub = (a: Vec, b: Vec): Vec => ({ x: a.x - b.x, y: a.y - b.y });
export const scale = (a: Vec, s: number): Vec => ({ x: a.x * s, y: a.y * s });
export const len = (a: Vec) => Math.hypot(a.x, a.y);
export const dist = (a: Vec, b: Vec) => Math.hypot(a.x - b.x, a.y - b.y);
export const clamp = (v: number, min: number, max: number) =>
  Math.min(max, Math.max(min, v));

/** Rotates a vector around the origin by `angle` radians. */
export function rotate(p: Vec, angle: number): Vec {
  if (!angle) return p;
  const c = Math.cos(angle);
  const s = Math.sin(angle);
  return { x: p.x * c - p.y * s, y: p.x * s + p.y * c };
}

/** Rotates `p` around `center`. */
export function rotateAround(p: Vec, center: Vec, angle: number): Vec {
  return add(center, rotate(sub(p, center), angle));
}

export const center = (b: Box): Vec => ({ x: b.x + b.w / 2, y: b.y + b.h / 2 });

/** The four corners of a box rotated around its centre (tl, tr, br, bl). */
export function corners(b: Box, angle = 0): Vec[] {
  const c = center(b);
  return [
    { x: b.x, y: b.y },
    { x: b.x + b.w, y: b.y },
    { x: b.x + b.w, y: b.y + b.h },
    { x: b.x, y: b.y + b.h },
  ].map((p) => rotateAround(p, c, angle));
}

/** Axis-aligned bounds of a list of points. */
export function boundsOf(points: Vec[]): Box {
  if (!points.length) return { x: 0, y: 0, w: 0, h: 0 };
  let x0 = Infinity;
  let y0 = Infinity;
  let x1 = -Infinity;
  let y1 = -Infinity;
  for (const p of points) {
    x0 = Math.min(x0, p.x);
    y0 = Math.min(y0, p.y);
    x1 = Math.max(x1, p.x);
    y1 = Math.max(y1, p.y);
  }
  return { x: x0, y: y0, w: x1 - x0, h: y1 - y0 };
}

export function unionBoxes(boxes: Box[]): Box {
  return boundsOf(
    boxes.flatMap((b) => [vec(b.x, b.y), vec(b.x + b.w, b.y + b.h)]),
  );
}

export function boxesIntersect(a: Box, b: Box) {
  return (
    a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y
  );
}

export function boxContains(outer: Box, inner: Box) {
  return (
    inner.x >= outer.x &&
    inner.y >= outer.y &&
    inner.x + inner.w <= outer.x + outer.w &&
    inner.y + inner.h <= outer.y + outer.h
  );
}

/** Normalised box from two corner points. */
export function boxFromPoints(a: Vec, b: Vec): Box {
  return {
    x: Math.min(a.x, b.x),
    y: Math.min(a.y, b.y),
    w: Math.abs(a.x - b.x),
    h: Math.abs(a.y - b.y),
  };
}

/** Distance from point `p` to the segment a–b. */
export function distToSegment(p: Vec, a: Vec, b: Vec) {
  const ab = sub(b, a);
  const l2 = ab.x * ab.x + ab.y * ab.y;
  if (!l2) return dist(p, a);
  const t = clamp(((p.x - a.x) * ab.x + (p.y - a.y) * ab.y) / l2, 0, 1);
  return dist(p, { x: a.x + ab.x * t, y: a.y + ab.y * t });
}

/** Normalises an angle to (-π, π]. */
export function normAngle(a: number) {
  let r = a % (Math.PI * 2);
  if (r <= -Math.PI) r += Math.PI * 2;
  if (r > Math.PI) r -= Math.PI * 2;
  return r;
}

export const toDeg = (r: number) => (r * 180) / Math.PI;
export const toRad = (d: number) => (d * Math.PI) / 180;

/** Snaps an angle to `step` radians; also pulls to the nearest right angle within `tolerance`. */
export function snapAngle(
  angle: number,
  step: number | null,
  tolerance = toRad(3),
) {
  if (step) return normAngle(Math.round(angle / step) * step);
  const right = Math.round(angle / (Math.PI / 2)) * (Math.PI / 2);
  return Math.abs(angle - right) < tolerance
    ? normAngle(right)
    : normAngle(angle);
}

/**
 * Ramer–Douglas–Peucker simplification for freehand strokes: drops points
 * that lie within `epsilon` of the line between their neighbours.
 */
export function simplify(points: Vec[], epsilon: number): Vec[] {
  if (points.length < 3) return points;
  let maxD = 0;
  let index = 0;
  const a = points[0];
  const b = points[points.length - 1];
  for (let i = 1; i < points.length - 1; i++) {
    const d = distToSegment(points[i], a, b);
    if (d > maxD) {
      maxD = d;
      index = i;
    }
  }
  if (maxD <= epsilon) return [a, b];
  const left = simplify(points.slice(0, index + 1), epsilon);
  const right = simplify(points.slice(index), epsilon);
  return [...left.slice(0, -1), ...right];
}
