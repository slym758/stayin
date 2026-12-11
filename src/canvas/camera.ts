/**
 * The view onto the document. `x, y` is the screen position (CSS px, from the
 * canvas element's top-left) of world point (0, 0); `zoom` is screen px per
 * world px.
 */

import { clamp, type Box, type Vec } from "./math";

export interface Camera {
  x: number;
  y: number;
  zoom: number;
}

export const MIN_ZOOM = 0.02;
export const MAX_ZOOM = 32;
/** Steps used by the zoom in / out buttons and keys. */
export const ZOOM_STEPS = [
  0.05, 0.1, 0.25, 0.33, 0.5, 0.67, 0.75, 1, 1.25, 1.5, 2, 3, 4, 6, 8, 12, 16,
  24, 32,
];

export const toScreen = (c: Camera, p: Vec): Vec => ({
  x: p.x * c.zoom + c.x,
  y: p.y * c.zoom + c.y,
});
export const toWorldPoint = (c: Camera, p: Vec): Vec => ({
  x: (p.x - c.x) / c.zoom,
  y: (p.y - c.y) / c.zoom,
});

/** Zooms to `zoom`, keeping the world point under screen point `at` in place. */
export function zoomAt(c: Camera, zoom: number, at: Vec): Camera {
  const z = clamp(zoom, MIN_ZOOM, MAX_ZOOM);
  const w = toWorldPoint(c, at);
  return { zoom: z, x: at.x - w.x * z, y: at.y - w.y * z };
}

/** Next step up or down from the current zoom. */
export function stepZoom(zoom: number, dir: 1 | -1): number {
  if (dir > 0) return ZOOM_STEPS.find((s) => s > zoom * 1.001) ?? MAX_ZOOM;
  return [...ZOOM_STEPS].reverse().find((s) => s < zoom / 1.001) ?? MIN_ZOOM;
}

/** Camera that shows `box` centred in a viewport of `vw × vh`, with `padding` px around it. */
export function fitBox(
  box: Box,
  vw: number,
  vh: number,
  padding = 48,
  maxZoom = 1,
): Camera {
  const zoom = clamp(
    Math.min(
      (vw - padding * 2) / Math.max(1, box.w),
      (vh - padding * 2) / Math.max(1, box.h),
      maxZoom,
    ),
    MIN_ZOOM,
    MAX_ZOOM,
  );
  return {
    zoom,
    x: (vw - box.w * zoom) / 2 - box.x * zoom,
    y: (vh - box.h * zoom) / 2 - box.y * zoom,
  };
}

export const panBy = (c: Camera, dx: number, dy: number): Camera => ({
  ...c,
  x: c.x + dx,
  y: c.y + dy,
});
