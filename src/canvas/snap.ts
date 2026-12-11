/**
 * Smart guides: while moving or resizing, edges and centres pull towards the
 * artboard's edges and centre and towards other nodes. Pure.
 */

import type { Box } from "./math";
import type { Guide } from "./types";

export interface SnapResult {
  dx: number;
  dy: number;
  guides: Guide[];
}

const xs = (b: Box) => [b.x, b.x + b.w / 2, b.x + b.w];
const ys = (b: Box) => [b.y, b.y + b.h / 2, b.y + b.h];

/**
 * Finds the smallest shift (≤ threshold on each axis) that lines `moving` up
 * with any of `targets`. Guide lines span both boxes involved.
 */
export function snapMove(
  moving: Box,
  targets: Box[],
  threshold: number,
): SnapResult {
  const best = { dx: Infinity, dy: Infinity };
  for (const t of targets) {
    for (const a of xs(moving))
      for (const b of xs(t))
        if (Math.abs(b - a) <= threshold && Math.abs(b - a) < Math.abs(best.dx))
          best.dx = b - a;
    for (const a of ys(moving))
      for (const b of ys(t))
        if (Math.abs(b - a) <= threshold && Math.abs(b - a) < Math.abs(best.dy))
          best.dy = b - a;
  }
  const dx = Number.isFinite(best.dx) ? best.dx : 0;
  const dy = Number.isFinite(best.dy) ? best.dy : 0;
  const moved = { ...moving, x: moving.x + dx, y: moving.y + dy };
  return {
    dx,
    dy,
    guides: guidesFor(
      moved,
      targets,
      Number.isFinite(best.dx),
      Number.isFinite(best.dy),
    ),
  };
}

/** Snaps single coordinates (a dragged edge) to target lines on one axis. */
export function snapValue(
  value: number,
  lines: number[],
  threshold: number,
): number | null {
  let best: number | null = null;
  for (const l of lines)
    if (
      Math.abs(l - value) <= threshold &&
      (best === null || Math.abs(l - value) < Math.abs(best - value))
    )
      best = l;
  return best;
}

export const snapLinesX = (targets: Box[]) => targets.flatMap(xs);
export const snapLinesY = (targets: Box[]) => targets.flatMap(ys);

/** Guide lines for every exact alignment between `box` and the targets. */
export function guidesFor(
  box: Box,
  targets: Box[],
  onX = true,
  onY = true,
): Guide[] {
  const out: Guide[] = [];
  const eps = 0.01;
  for (const t of targets) {
    if (onX)
      for (const a of xs(box))
        for (const b of xs(t))
          if (Math.abs(a - b) < eps)
            out.push({
              axis: "x",
              at: a,
              from: Math.min(box.y, t.y),
              to: Math.max(box.y + box.h, t.y + t.h),
            });
    if (onY)
      for (const a of ys(box))
        for (const b of ys(t))
          if (Math.abs(a - b) < eps)
            out.push({
              axis: "y",
              at: a,
              from: Math.min(box.x, t.x),
              to: Math.max(box.x + box.w, t.x + t.w),
            });
  }
  return out;
}
