/** Pure document operations. Every function returns a new document; inputs are never mutated. */

import type { Box } from "./math";
import {
  NEUTRAL_FILTERS,
  type CanvasDoc,
  type CanvasNode,
  type ImageNode,
  type PathNode,
  type ShapeNode,
  type TextNode,
} from "./types";

let counter = 0;
export function newId(prefix = "n") {
  counter = (counter + 1) % 1_000_000;
  return `${prefix}${Date.now().toString(36)}${counter.toString(36)}${Math.random().toString(36).slice(2, 6)}`;
}

export function createDoc(
  width = 1080,
  height = 1080,
  background: string | null = "#ffffff",
): CanvasDoc {
  return { width, height, background, nodes: [] };
}

const base = (name: string, box: Box) => ({
  id: newId(),
  name,
  ...box,
  rotation: 0,
  opacity: 1,
  visible: true,
  locked: false,
  blend: "source-over" as const,
  flipX: false,
  flipY: false,
  shadow: null,
});

export function imageNode(asset: string, box: Box, name = "Image"): ImageNode {
  return {
    ...base(name, box),
    type: "image",
    asset,
    filters: { ...NEUTRAL_FILTERS },
    radius: 0,
    stroke: null,
  };
}

export function textNode(
  text: string,
  box: Box,
  opts: Partial<TextNode> = {},
): TextNode {
  return {
    ...base(text.split("\n")[0].slice(0, 24) || "Text", box),
    type: "text",
    text,
    font: "sans",
    size: 64,
    weight: 800,
    italic: false,
    align: "left",
    lineHeight: 1.2,
    letterSpacing: 0,
    fill: "#15161c",
    stroke: null,
    background: null,
    ...opts,
  };
}

export function shapeNode(
  type: "rect" | "ellipse",
  box: Box,
  opts: Partial<ShapeNode> = {},
): ShapeNode {
  return {
    ...base(type === "rect" ? "Rectangle" : "Ellipse", box),
    type,
    fill: "#6c5ce7",
    stroke: null,
    radius: 0,
    ...opts,
  };
}

/** Builds a path node from world-space points; the box is their bounds. */
export function pathNode(
  type: PathNode["type"],
  world: number[],
  stroke: PathNode["stroke"],
): PathNode {
  let x0 = Infinity;
  let y0 = Infinity;
  let x1 = -Infinity;
  let y1 = -Infinity;
  for (let i = 0; i < world.length; i += 2) {
    x0 = Math.min(x0, world[i]);
    x1 = Math.max(x1, world[i]);
    y0 = Math.min(y0, world[i + 1]);
    y1 = Math.max(y1, world[i + 1]);
  }
  const points = world.map((v, i) => (i % 2 ? v - y0 : v - x0));
  const names = { line: "Line", arrow: "Arrow", draw: "Drawing" };
  return {
    ...base(names[type], {
      x: x0,
      y: y0,
      w: Math.max(1, x1 - x0),
      h: Math.max(1, y1 - y0),
    }),
    type,
    points,
    stroke,
  };
}

export const findNode = (doc: CanvasDoc, id: string) =>
  doc.nodes.find((n) => n.id === id);

export function addNodes(doc: CanvasDoc, nodes: CanvasNode[]): CanvasDoc {
  return { ...doc, nodes: [...doc.nodes, ...nodes] };
}

export function removeNodes(doc: CanvasDoc, ids: string[]): CanvasDoc {
  const set = new Set(ids);
  return { ...doc, nodes: doc.nodes.filter((n) => !set.has(n.id)) };
}

/** Applies a partial update to one node (type-safe for shared fields, loose for type-specific ones). */
export function updateNode(
  doc: CanvasDoc,
  id: string,
  patch: Partial<CanvasNode> | ((n: CanvasNode) => Partial<CanvasNode>),
): CanvasDoc {
  return {
    ...doc,
    nodes: doc.nodes.map((n) =>
      n.id === id
        ? ({
            ...n,
            ...(typeof patch === "function" ? patch(n) : patch),
          } as CanvasNode)
        : n,
    ),
  };
}

export function updateNodes(
  doc: CanvasDoc,
  ids: string[],
  patch: (n: CanvasNode) => Partial<CanvasNode>,
): CanvasDoc {
  const set = new Set(ids);
  return {
    ...doc,
    nodes: doc.nodes.map((n) =>
      set.has(n.id) ? ({ ...n, ...patch(n) } as CanvasNode) : n,
    ),
  };
}

/** Copies nodes with new ids, offset by `offset` px; returns the new doc and the new ids. */
export function duplicateNodes(
  doc: CanvasDoc,
  ids: string[],
  offset = 24,
): { doc: CanvasDoc; ids: string[] } {
  const set = new Set(ids);
  const copies = doc.nodes
    .filter((n) => set.has(n.id))
    .map(
      (n) =>
        ({
          ...structuredClone(n),
          id: newId(),
          x: n.x + offset,
          y: n.y + offset,
        }) as CanvasNode,
    );
  return { doc: addNodes(doc, copies), ids: copies.map((c) => c.id) };
}

export type Order = "forward" | "backward" | "front" | "back";

/** Moves nodes in the stacking order (end of the list is drawn on top). */
export function reorder(
  doc: CanvasDoc,
  ids: string[],
  order: Order,
): CanvasDoc {
  const set = new Set(ids);
  const nodes = [...doc.nodes];
  if (order === "front")
    return {
      ...doc,
      nodes: [
        ...nodes.filter((n) => !set.has(n.id)),
        ...nodes.filter((n) => set.has(n.id)),
      ],
    };
  if (order === "back")
    return {
      ...doc,
      nodes: [
        ...nodes.filter((n) => set.has(n.id)),
        ...nodes.filter((n) => !set.has(n.id)),
      ],
    };
  if (order === "forward") {
    for (let i = nodes.length - 2; i >= 0; i--) {
      if (set.has(nodes[i].id) && !set.has(nodes[i + 1].id))
        [nodes[i], nodes[i + 1]] = [nodes[i + 1], nodes[i]];
    }
  } else {
    for (let i = 1; i < nodes.length; i++) {
      if (set.has(nodes[i].id) && !set.has(nodes[i - 1].id))
        [nodes[i], nodes[i - 1]] = [nodes[i - 1], nodes[i]];
    }
  }
  return { ...doc, nodes };
}

/** Moves one node to an exact index in the stacking order (for drag-and-drop in a layer list). */
export function moveToIndex(
  doc: CanvasDoc,
  id: string,
  index: number,
): CanvasDoc {
  const from = doc.nodes.findIndex((n) => n.id === id);
  if (from < 0) return doc;
  const nodes = [...doc.nodes];
  const [node] = nodes.splice(from, 1);
  nodes.splice(Math.max(0, Math.min(nodes.length, index)), 0, node);
  return { ...doc, nodes };
}

/** Fits a w×h item inside the artboard (at most `fraction` of it), centred. */
export function fitInside(
  doc: Pick<CanvasDoc, "width" | "height">,
  w: number,
  h: number,
  fraction = 0.8,
): Box {
  const s = Math.min(
    1,
    (doc.width * fraction) / w,
    (doc.height * fraction) / h,
  );
  const W = w * s;
  const H = h * s;
  return { x: (doc.width - W) / 2, y: (doc.height - H) / 2, w: W, h: H };
}
