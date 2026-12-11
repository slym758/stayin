/**
 * The canvas document: plain, serialisable data. Coordinates are artboard
 * pixels; `x, y, w, h` describe a node's box before rotation, and rotation
 * (radians) turns it around the box centre.
 */

export type BlendMode =
  | "source-over"
  | "multiply"
  | "screen"
  | "overlay"
  | "darken"
  | "lighten"
  | "color-dodge"
  | "color-burn"
  | "hard-light"
  | "soft-light"
  | "difference"
  | "exclusion"
  | "hue"
  | "saturation"
  | "color"
  | "luminosity";

export interface Shadow {
  color: string;
  blur: number;
  x: number;
  y: number;
}

export interface Stroke {
  color: string;
  width: number;
  dash?: boolean;
}

interface NodeBase {
  id: string;
  name: string;
  x: number;
  y: number;
  w: number;
  h: number;
  rotation: number;
  /** 0–1 */
  opacity: number;
  visible: boolean;
  locked: boolean;
  blend: BlendMode;
  flipX: boolean;
  flipY: boolean;
  shadow: Shadow | null;
}

/** Image adjustments, applied with canvas filters. Neutral values leave the image unchanged. */
export interface Filters {
  /** percent, 100 = unchanged */
  brightness: number;
  contrast: number;
  saturate: number;
  /** 0–100 */
  grayscale: number;
  sepia: number;
  invert: number;
  /** degrees */
  hue: number;
  /** px */
  blur: number;
}

export const NEUTRAL_FILTERS: Filters = {
  brightness: 100,
  contrast: 100,
  saturate: 100,
  grayscale: 0,
  sepia: 0,
  invert: 0,
  hue: 0,
  blur: 0,
};

export interface ImageNode extends NodeBase {
  type: "image";
  /** Key into the editor's asset store. */
  asset: string;
  filters: Filters;
  radius: number;
  stroke: Stroke | null;
}

export type FontFamily = "sans" | "serif" | "mono" | "display" | "hand";
export type TextAlign = "left" | "center" | "right";

export interface TextNode extends NodeBase {
  type: "text";
  text: string;
  font: FontFamily;
  size: number;
  weight: 400 | 600 | 800;
  italic: boolean;
  align: TextAlign;
  /** multiple of size */
  lineHeight: number;
  /** px */
  letterSpacing: number;
  fill: string;
  stroke: Stroke | null;
  /** Rounded box behind the text. */
  background: { color: string; padding: number; radius: number } | null;
}

export interface ShapeNode extends NodeBase {
  type: "rect" | "ellipse";
  fill: string | null;
  stroke: Stroke | null;
  radius: number;
}

/** Straight lines, arrows and freehand strokes keep their points in box-local coordinates. */
export interface PathNode extends NodeBase {
  type: "line" | "arrow" | "draw";
  points: number[];
  stroke: Stroke;
}

export type CanvasNode = ImageNode | TextNode | ShapeNode | PathNode;
export type NodeType = CanvasNode["type"];

export interface CanvasDoc {
  width: number;
  height: number;
  /** null = transparent */
  background: string | null;
  nodes: CanvasNode[];
}

export type Tool =
  "select" | "hand" | "text" | "rect" | "ellipse" | "line" | "arrow" | "draw";

export type Handle =
  "nw" | "n" | "ne" | "e" | "se" | "s" | "sw" | "w" | "rotate" | "p0" | "p1";

export interface Guide {
  axis: "x" | "y";
  /** world coordinate of the line */
  at: number;
  from: number;
  to: number;
}
