/** Node geometry: bounds, hit testing, handles, and the move / resize / rotate maths. Pure. */

import {
  add,
  boundsOf,
  center,
  corners,
  distToSegment,
  rotate,
  sub,
  unionBoxes,
  vec,
  type Box,
  type Vec,
} from "./math";
import type { CanvasNode, Handle, PathNode } from "./types";

/** Axis-aligned bounds of a node, rotation included. */
export function nodeBounds(n: CanvasNode): Box {
  return boundsOf(corners(n, n.rotation));
}

export function selectionBounds(nodes: CanvasNode[]): Box | null {
  return nodes.length ? unionBoxes(nodes.map(nodeBounds)) : null;
}

/** World point → node-local point (origin at the box's top-left, rotation removed). */
export function toLocal(n: CanvasNode, p: Vec): Vec {
  const c = center(n);
  const q = rotate(sub(p, c), -n.rotation);
  return { x: q.x + n.w / 2, y: q.y + n.h / 2 };
}

/** Node-local point → world point. */
export function toWorld(n: CanvasNode, p: Vec): Vec {
  const c = center(n);
  return add(c, rotate({ x: p.x - n.w / 2, y: p.y - n.h / 2 }, n.rotation));
}

function pathPoints(n: PathNode): Vec[] {
  const out: Vec[] = [];
  for (let i = 0; i < n.points.length; i += 2)
    out.push(vec(n.points[i], n.points[i + 1]));
  return out;
}

/** True when world point `p` touches the node; `tol` is in world units. */
export function hitNode(n: CanvasNode, p: Vec, tol: number): boolean {
  if (!n.visible) return false;
  const l = toLocal(n, p);
  if (n.type === "line" || n.type === "arrow" || n.type === "draw") {
    const pts = pathPoints(n);
    const reach = tol + n.stroke.width / 2;
    for (let i = 1; i < pts.length; i++)
      if (distToSegment(l, pts[i - 1], pts[i]) <= reach) return true;
    return (
      pts.length === 1 && Math.hypot(l.x - pts[0].x, l.y - pts[0].y) <= reach
    );
  }
  if (n.type === "ellipse") {
    const rx = n.w / 2 + tol;
    const ry = n.h / 2 + tol;
    const dx = l.x - n.w / 2;
    const dy = l.y - n.h / 2;
    return (dx * dx) / (rx * rx) + (dy * dy) / (ry * ry) <= 1;
  }
  return l.x >= -tol && l.y >= -tol && l.x <= n.w + tol && l.y <= n.h + tol;
}

/** Top-most node under the point (last in the list wins). */
export function hitTest(
  nodes: CanvasNode[],
  p: Vec,
  tol: number,
  includeLocked = false,
): CanvasNode | null {
  for (let i = nodes.length - 1; i >= 0; i--) {
    const n = nodes[i];
    if ((includeLocked || !n.locked) && hitNode(n, p, tol)) return n;
  }
  return null;
}

const HANDLE_POS: Record<
  Exclude<Handle, "rotate" | "p0" | "p1">,
  [number, number]
> = {
  nw: [0, 0],
  n: [0.5, 0],
  ne: [1, 0],
  e: [1, 0.5],
  se: [1, 1],
  s: [0.5, 1],
  sw: [0, 1],
  w: [0, 0.5],
};

export const isLinear = (
  n: CanvasNode,
): n is PathNode & { type: "line" | "arrow" } =>
  n.type === "line" || n.type === "arrow";

/**
 * Handle positions in world space for a frame (a node, or the box around a
 * multi-selection). `rotateOffset` is the rotate handle's distance above the
 * top edge, in world units (screen px / zoom).
 */
export function frameHandles(
  frame: Box,
  rotation: number,
  rotateOffset: number,
): { handle: Handle; at: Vec }[] {
  const c = center(frame);
  const out = (Object.keys(HANDLE_POS) as (keyof typeof HANDLE_POS)[]).map(
    (h) => {
      const [fx, fy] = HANDLE_POS[h];
      return {
        handle: h as Handle,
        at: add(
          c,
          rotate(
            { x: (fx - 0.5) * frame.w, y: (fy - 0.5) * frame.h },
            rotation,
          ),
        ),
      };
    },
  );
  out.push({
    handle: "rotate",
    at: add(c, rotate({ x: 0, y: -frame.h / 2 - rotateOffset }, rotation)),
  });
  return out;
}

export function lineHandles(n: PathNode): { handle: Handle; at: Vec }[] {
  return [
    { handle: "p0", at: toWorld(n, vec(n.points[0], n.points[1])) },
    {
      handle: "p1",
      at: toWorld(
        n,
        vec(n.points[n.points.length - 2], n.points[n.points.length - 1]),
      ),
    },
  ];
}

/** Cursor for a resize handle, adjusted for the frame's rotation. */
export function handleCursor(h: Handle, rotation: number): string {
  if (h === "rotate") return "grab";
  if (h === "p0" || h === "p1") return "crosshair";
  const order = ["n", "ne", "e", "se", "s", "sw", "w", "nw"];
  const steps = Math.round((rotation * 180) / Math.PI / 45);
  const i = (order.indexOf(h) + steps + 80) % 8;
  return [
    "ns-resize",
    "nesw-resize",
    "ew-resize",
    "nwse-resize",
    "ns-resize",
    "nesw-resize",
    "ew-resize",
    "nwse-resize",
  ][i];
}

export interface ResizeOpts {
  keepRatio: boolean;
  fromCenter: boolean;
  min?: number;
}

/**
 * Resizes a box (optionally rotated) by dragging `handle` to world point `p`.
 * The opposite edge or corner stays put (or the centre, with `fromCenter`).
 * Returns the new unrotated box.
 */
export function resizeBox(
  box: Box,
  rotation: number,
  handle: Handle,
  p: Vec,
  opts: ResizeOpts,
): Box {
  const min = opts.min ?? 1;
  const [fx, fy] = HANDLE_POS[handle as keyof typeof HANDLE_POS] ?? [1, 1];
  const c = center(box);
  // Pointer in the box's frame, relative to its centre.
  const l = rotate(sub(p, c), -rotation);
  const hx = fx - 0.5; // -0.5, 0 or 0.5
  const hy = fy - 0.5;
  const anchor = opts.fromCenter ? vec(0, 0) : vec(-hx * box.w, -hy * box.h);
  let w = box.w;
  let h = box.h;
  if (hx) w = opts.fromCenter ? Math.abs(l.x) * 2 : Math.abs(l.x - anchor.x);
  if (hy) h = opts.fromCenter ? Math.abs(l.y) * 2 : Math.abs(l.y - anchor.y);
  if (opts.keepRatio && box.w > 0 && box.h > 0) {
    const ratio = box.w / box.h;
    if (hx && hy) {
      // Corner: follow whichever axis moved further.
      if (w / box.w > h / box.h) h = w / ratio;
      else w = h * ratio;
    } else if (hx) h = w / ratio;
    else w = h * ratio;
  }
  w = Math.max(min, w);
  h = Math.max(min, h);
  // Which way the box grows from the anchor (flips when dragged past it).
  const sx = hx ? Math.sign(l.x - anchor.x) || Math.sign(hx) : 0;
  const sy = hy ? Math.sign(l.y - anchor.y) || Math.sign(hy) : 0;
  let localCenter: Vec;
  if (opts.fromCenter) localCenter = vec(0, 0);
  else {
    localCenter = vec(
      hx ? anchor.x + (sx * w) / 2 : 0,
      hy ? anchor.y + (sy * h) / 2 : 0,
    );
    // Edge handles with keepRatio grow the other axis around the middle.
  }
  const nc = add(c, rotate(localCenter, rotation));
  return { x: nc.x - w / 2, y: nc.y - h / 2, w, h };
}

/** Applies a new box to a node, scaling path points with it. */
export function withBox(n: CanvasNode, box: Box): CanvasNode {
  if (n.type === "line" || n.type === "arrow" || n.type === "draw") {
    const sx = n.w ? box.w / n.w : 1;
    const sy = n.h ? box.h / n.h : 1;
    return {
      ...n,
      ...box,
      points: n.points.map((v, i) => (i % 2 ? v * sy : v * sx)),
    };
  }
  return { ...n, ...box };
}

/**
 * Scales every node from an old frame to a new frame (multi-selection resize).
 * Positions and sizes scale; rotations stay.
 */
export function scaleNodes(
  nodes: CanvasNode[],
  from: Box,
  to: Box,
): CanvasNode[] {
  const sx = from.w ? to.w / from.w : 1;
  const sy = from.h ? to.h / from.h : 1;
  return nodes.map((n) => {
    const c = center(n);
    const nc = vec(to.x + (c.x - from.x) * sx, to.y + (c.y - from.y) * sy);
    const w = Math.max(1, n.w * sx);
    const h = Math.max(1, n.h * sy);
    const scaled = withBox(n, { x: nc.x - w / 2, y: nc.y - h / 2, w, h });
    return n.type === "text"
      ? { ...scaled, size: Math.max(1, n.size * Math.min(sx, sy)) }
      : scaled;
  });
}

/** Moves a line/arrow endpoint to world point `p`, rebuilding the box around both ends. */
export function moveEndpoint(
  n: PathNode,
  which: "p0" | "p1",
  p: Vec,
): PathNode {
  const a = toWorld(n, vec(n.points[0], n.points[1]));
  const b = toWorld(n, vec(n.points[2], n.points[3]));
  const [p0, p1] = which === "p0" ? [p, b] : [a, p];
  const x = Math.min(p0.x, p1.x);
  const y = Math.min(p0.y, p1.y);
  return {
    ...n,
    rotation: 0,
    x,
    y,
    w: Math.max(1, Math.abs(p0.x - p1.x)),
    h: Math.max(1, Math.abs(p0.y - p1.y)),
    points: [p0.x - x, p0.y - y, p1.x - x, p1.y - y],
  };
}

/** Rotates nodes as a group around `pivot` by `delta` radians. */
export function rotateNodes(
  nodes: CanvasNode[],
  pivot: Vec,
  delta: number,
): CanvasNode[] {
  return nodes.map((n) => {
    const c = add(pivot, rotate(sub(center(n), pivot), delta));
    return {
      ...n,
      x: c.x - n.w / 2,
      y: c.y - n.h / 2,
      rotation: n.rotation + delta,
    };
  });
}
