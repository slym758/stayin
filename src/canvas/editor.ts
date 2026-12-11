/**
 * The canvas editor: owns the document, selection, camera and undo history,
 * turns pointer / wheel / keyboard input into edits, and draws the live view.
 * Framework-agnostic; React binds to it through `subscribe` / `getState`.
 */

import { AssetStore } from "./assets";
import {
  fitBox,
  panBy,
  stepZoom,
  toScreen,
  toWorldPoint,
  zoomAt,
  type Camera,
} from "./camera";
import { exportDoc, type ExportOpts } from "./export";
import {
  frameHandles,
  handleCursor,
  hitTest,
  isLinear,
  lineHandles,
  moveEndpoint,
  nodeBounds,
  resizeBox,
  rotateNodes,
  scaleNodes,
  selectionBounds,
  withBox,
} from "./geometry";
import { History } from "./history";
import {
  boxFromPoints,
  boxesIntersect,
  center,
  clamp,
  corners,
  dist,
  simplify,
  snapAngle,
  sub,
  toDeg,
  toRad,
  vec,
  type Box,
  type Vec,
} from "./math";
import { drawDoc, drawNode, type Ctx } from "./render";
import {
  addNodes,
  duplicateNodes,
  findNode,
  fitInside,
  imageNode,
  moveToIndex,
  pathNode,
  removeNodes,
  reorder,
  shapeNode,
  textNode,
  updateNode,
  updateNodes,
  type Order,
} from "./scene";
import { snapLinesX, snapLinesY, snapMove, snapValue } from "./snap";
import { measureNode, naturalWidth } from "./text";
import type {
  CanvasDoc,
  CanvasNode,
  Guide,
  Handle,
  PathNode,
  TextNode,
  Tool,
} from "./types";

export interface EditorOptions {
  /** View only: no selecting or editing; dragging pans. */
  readOnly?: boolean;
  /** Selection and handle colour. */
  accent?: string;
  /** Default text colour for new text. */
  ink?: string;
}

export interface EditorState {
  doc: CanvasDoc;
  selection: string[];
  tool: Tool;
  camera: Camera;
  /** Camera follows the canvas size until the person pans or zooms. */
  fitted: boolean;
  viewport: { w: number; h: number };
  hover: string | null;
  editing: string | null;
  guides: Guide[];
  marquee: Box | null;
  draft: CanvasNode | null;
  /** Live readout while dragging (size, angle). */
  readout: string | null;
  canUndo: boolean;
  canRedo: boolean;
  /** Before/after split, 0–1 of the artboard width, when comparing. */
  compare: number | null;
  snapping: boolean;
  /** Paint settings for the line, arrow and draw tools. */
  pen: { color: string; width: number };
  /** Fill for new rectangles and ellipses. */
  shapeFill: string;
}

type Gesture =
  | { kind: "pan"; start: Vec; cam: Camera }
  | { kind: "pinch"; d0: number; mid0: Vec; cam: Camera }
  | {
      kind: "move";
      start: Vec;
      originals: CanvasNode[];
      base: CanvasDoc;
      moved: boolean;
    }
  | {
      kind: "resize";
      handle: Handle;
      originals: CanvasNode[];
      frame: Box;
      rotation: number;
      base: CanvasDoc;
    }
  | {
      kind: "rotate";
      pivot: Vec;
      a0: number;
      originals: CanvasNode[];
      base: CanvasDoc;
    }
  | {
      kind: "endpoint";
      which: "p0" | "p1";
      original: PathNode;
      base: CanvasDoc;
    }
  | { kind: "marquee"; start: Vec; keep: string[] }
  | { kind: "create"; type: "rect" | "ellipse" | "line" | "arrow"; start: Vec }
  | { kind: "draw"; points: Vec[] }
  | { kind: "split" };

const HANDLE_HIT = 9;
const ROTATE_OFFSET = 26;
const SNAP_PX = 6;

const isTextTarget = (t: EventTarget | null) =>
  t instanceof HTMLElement &&
  !!t.closest("input, textarea, select, [contenteditable=true]");

export class Editor {
  readonly assets = new AssetStore();
  private history = new History<CanvasDoc>();
  private state: EditorState;
  private listeners = new Set<() => void>();
  private canvas: HTMLCanvasElement | null = null;
  private ctx: CanvasRenderingContext2D | null = null;
  private dpr = 1;
  private frame = 0;
  private gesture: Gesture | null = null;
  private pointers = new Map<number, Vec>();
  private space = false;
  private clipboard: CanvasNode[] = [];
  private compareImage: ImageBitmap | HTMLImageElement | null = null;
  /** Text nodes that grow with their content until resized by hand. */
  private autoWidth = new Set<string>();
  private cleanup: (() => void)[] = [];
  readonly options: EditorOptions;
  private showToken = 0;

  /** Gives keyboard focus back to the canvas. */
  focus = () => this.canvas?.focus({ preventScroll: true });

  setAccent(accent: string) {
    this.options.accent = accent;
    this.requestRender();
  }

  constructor(doc: CanvasDoc, options: EditorOptions = {}) {
    this.options = options;
    this.state = {
      doc,
      selection: [],
      tool: "select",
      camera: { x: 0, y: 0, zoom: 1 },
      fitted: true,
      viewport: { w: 0, h: 0 },
      hover: null,
      editing: null,
      guides: [],
      marquee: null,
      draft: null,
      readout: null,
      canUndo: false,
      canRedo: false,
      compare: null,
      snapping: true,
      pen: { color: "#ff4d6d", width: 6 },
      shapeFill: "#6c5ce7",
    };
    this.assets.subscribe(() => this.requestRender());
  }

  /* ───────────── state ───────────── */

  getState = () => this.state;

  subscribe = (fn: () => void) => {
    this.listeners.add(fn);
    return () => {
      this.listeners.delete(fn);
    };
  };

  private set(patch: Partial<EditorState>) {
    this.state = { ...this.state, ...patch };
    this.listeners.forEach((l) => l());
    this.requestRender();
  }

  get doc() {
    return this.state.doc;
  }

  get selectedNodes() {
    const set = new Set(this.state.selection);
    return this.state.doc.nodes.filter((n) => set.has(n.id));
  }

  /** Replaces the document as one undoable step (merged with the previous one when `key` matches). */
  change(fn: (doc: CanvasDoc) => CanvasDoc, key: string | null = null) {
    const before = this.state.doc;
    const after = fn(before);
    if (after === before) return;
    this.history.push(before, key);
    this.set({
      doc: after,
      canUndo: true,
      canRedo: false,
      selection: this.state.selection.filter((id) => findNode(after, id)),
    });
  }

  /** Live change during a gesture: no history until `commit`. */
  private live(doc: CanvasDoc, extra: Partial<EditorState> = {}) {
    this.set({ doc, ...extra });
  }

  private commit(base: CanvasDoc) {
    if (this.state.doc !== base) {
      this.history.push(base);
      this.history.seal();
      this.set({ canUndo: true, canRedo: false });
    }
  }

  /** Loads a new document and clears history. */
  load(doc: CanvasDoc) {
    this.history.clear();
    this.set({
      doc,
      selection: [],
      editing: null,
      canUndo: false,
      canRedo: false,
      fitted: true,
    });
    this.fit();
  }

  undo = () => {
    this.finishEditing();
    const prev = this.history.undo(this.state.doc);
    if (prev)
      this.set({
        doc: prev,
        canUndo: this.history.canUndo,
        canRedo: this.history.canRedo,
        selection: this.state.selection.filter((id) => findNode(prev, id)),
      });
  };

  redo = () => {
    const next = this.history.redo(this.state.doc);
    if (next)
      this.set({
        doc: next,
        canUndo: this.history.canUndo,
        canRedo: this.history.canRedo,
        selection: this.state.selection.filter((id) => findNode(next, id)),
      });
  };

  /* ───────────── commands ───────────── */

  setTool = (tool: Tool) => {
    this.finishEditing();
    this.set({
      tool,
      selection: tool === "select" ? this.state.selection : [],
      hover: null,
    });
    this.updateCursor();
  };

  select = (ids: string[]) => this.set({ selection: ids });

  selectAll = () =>
    this.set({
      selection: this.state.doc.nodes
        .filter((n) => n.visible && !n.locked)
        .map((n) => n.id),
      tool: "select",
    });

  setSnapping = (snapping: boolean) => this.set({ snapping });
  setPen = (pen: Partial<EditorState["pen"]>) =>
    this.set({ pen: { ...this.state.pen, ...pen } });
  setShapeFill = (shapeFill: string) => this.set({ shapeFill });

  /** Patches every selected node. Text boxes re-measure their height. */
  updateSelected = (
    patch: Partial<CanvasNode> | ((n: CanvasNode) => Partial<CanvasNode>),
    key: string | null = null,
  ) => {
    const ids = this.state.selection;
    if (!ids.length) return;
    this.change(
      (d) =>
        fixText(
          updateNodes(d, ids, (n) =>
            typeof patch === "function" ? patch(n) : patch,
          ),
          ids,
        ),
      key,
    );
  };

  updateNode = (
    id: string,
    patch: Partial<CanvasNode>,
    key: string | null = null,
  ) => {
    this.change((d) => fixText(updateNode(d, id, patch), [id]), key);
  };

  setArtboard = (
    patch: Partial<Pick<CanvasDoc, "width" | "height" | "background">>,
    key: string | null = null,
  ) => {
    this.change(
      (d) => ({
        ...d,
        ...patch,
        width: Math.max(1, Math.round(patch.width ?? d.width)),
        height: Math.max(1, Math.round(patch.height ?? d.height)),
      }),
      key,
    );
    if (this.state.fitted) this.fit();
  };

  /** Shrinks or grows the artboard to the bounds of all visible nodes. */
  trimToContent = () => {
    const box = selectionBounds(this.state.doc.nodes.filter((n) => n.visible));
    if (!box) return;
    this.change((d) => ({
      ...d,
      width: Math.max(1, Math.round(box.w)),
      height: Math.max(1, Math.round(box.h)),
      nodes: d.nodes.map((n) =>
        withBox(n, { x: n.x - box.x, y: n.y - box.y, w: n.w, h: n.h }),
      ),
    }));
    this.fit();
  };

  deleteSelection = () => {
    const ids = this.state.selection;
    if (!ids.length) return;
    this.change((d) => removeNodes(d, ids));
    this.set({ selection: [] });
  };

  duplicate = () => {
    const ids = this.state.selection;
    if (!ids.length) return;
    let out: string[] = [];
    this.change((d) => {
      const r = duplicateNodes(d, ids);
      out = r.ids;
      return r.doc;
    });
    this.set({ selection: out });
  };

  copy = () => {
    this.clipboard = structuredClone(this.selectedNodes);
  };

  paste = () => {
    if (!this.clipboard.length) return false;
    const copies = this.clipboard.map((n) => ({
      ...structuredClone(n),
      id: `${n.id}-${Math.random().toString(36).slice(2, 7)}`,
      x: n.x + 24,
      y: n.y + 24,
    }));
    this.clipboard = copies;
    this.change((d) => addNodes(d, copies));
    this.set({ selection: copies.map((c) => c.id), tool: "select" });
    return true;
  };

  order = (o: Order) => this.change((d) => reorder(d, this.state.selection, o));
  moveLayer = (id: string, index: number) =>
    this.change((d) => moveToIndex(d, id, index));

  flip = (axis: "x" | "y") =>
    this.updateSelected((n) =>
      axis === "x" ? { flipX: !n.flipX } : { flipY: !n.flipY },
    );

  /** Aligns the selection to itself, or a single node to the artboard. */
  align = (to: "left" | "hcenter" | "right" | "top" | "vcenter" | "bottom") => {
    const nodes = this.selectedNodes;
    if (!nodes.length) return;
    const frame =
      nodes.length === 1
        ? { x: 0, y: 0, w: this.doc.width, h: this.doc.height }
        : selectionBounds(nodes)!;
    this.change((d) =>
      updateNodes(d, this.state.selection, (n) => {
        const b = nodeBounds(n);
        const dx =
          to === "left"
            ? frame.x - b.x
            : to === "right"
              ? frame.x + frame.w - (b.x + b.w)
              : to === "hcenter"
                ? frame.x + frame.w / 2 - (b.x + b.w / 2)
                : 0;
        const dy =
          to === "top"
            ? frame.y - b.y
            : to === "bottom"
              ? frame.y + frame.h - (b.y + b.h)
              : to === "vcenter"
                ? frame.y + frame.h / 2 - (b.y + b.h / 2)
                : 0;
        return { x: n.x + dx, y: n.y + dy };
      }),
    );
  };

  /** Spreads three or more nodes evenly between the outermost two. */
  distribute = (axis: "x" | "y") => {
    const nodes = [...this.selectedNodes].sort((a, b) =>
      axis === "x"
        ? nodeBounds(a).x - nodeBounds(b).x
        : nodeBounds(a).y - nodeBounds(b).y,
    );
    if (nodes.length < 3) return;
    const boxes = nodes.map(nodeBounds);
    const start = axis === "x" ? boxes[0].x : boxes[0].y;
    const last = boxes[boxes.length - 1];
    const end = axis === "x" ? last.x + last.w : last.y + last.h;
    const total = boxes.reduce((s, b) => s + (axis === "x" ? b.w : b.h), 0);
    const gap = (end - start - total) / (nodes.length - 1);
    let cursor = start;
    const target = new Map<string, number>();
    nodes.forEach((n, i) => {
      target.set(n.id, cursor - (axis === "x" ? boxes[i].x : boxes[i].y));
      cursor += (axis === "x" ? boxes[i].w : boxes[i].h) + gap;
    });
    this.change((d) =>
      updateNodes(
        d,
        nodes.map((n) => n.id),
        (n) =>
          axis === "x"
            ? { x: n.x + target.get(n.id)! }
            : { y: n.y + target.get(n.id)! },
      ),
    );
  };

  /**
   * Adds an image file as a layer. With `asDocument`, the artboard takes the
   * image's size and the image fills it.
   */
  async addImage(
    file: Blob,
    opts: {
      asDocument?: boolean;
      at?: Vec;
      locked?: boolean;
      name?: string;
    } = {},
  ) {
    const asset = await this.assets.add(file);
    if (opts.asDocument) {
      const node = imageNode(
        asset.id,
        { x: 0, y: 0, w: asset.width, h: asset.height },
        opts.name ?? (file instanceof File ? file.name : "Image"),
      );
      node.locked = !!opts.locked;
      this.load({
        width: asset.width,
        height: asset.height,
        background: null,
        nodes: [node],
      });
      return node;
    }
    const box = fitInside(this.doc, asset.width, asset.height);
    if (opts.at)
      Object.assign(box, {
        x: opts.at.x - box.w / 2,
        y: opts.at.y - box.h / 2,
      });
    const node = imageNode(
      asset.id,
      box,
      opts.name ?? (file instanceof File ? file.name : "Image"),
    );
    node.locked = !!opts.locked;
    this.change((d) => addNodes(d, [node]));
    this.set({ selection: [node.id], tool: "select" });
    return node;
  }

  /**
   * Shows one image as the whole document (viewers, previews). When the size
   * matches the current document the camera stays where the person left it.
   */
  async showImage(source: Blob | ImageBitmap) {
    // Several calls can overlap (preview frames, then the file): the last one wins.
    const token = ++this.showToken;
    const asset =
      this.assets.byFile(source) ??
      (source instanceof Blob
        ? await this.assets.add(source)
        : this.assets.addBitmap(source));
    if (token !== this.showToken) return;
    // Keep the shown picture plus a couple of recent ones (switching views stays instant).
    this.assets.prune([asset.id], 3);
    const doc = this.doc;
    const only =
      doc.nodes.length === 1 && doc.nodes[0].type === "image"
        ? doc.nodes[0]
        : null;
    if (only && doc.width === asset.width && doc.height === asset.height) {
      this.set({ doc: { ...doc, nodes: [{ ...only, asset: asset.id }] } });
      return;
    }
    const node = imageNode(
      asset.id,
      { x: 0, y: 0, w: asset.width, h: asset.height },
      "Image",
    );
    node.locked = true;
    this.load({
      width: asset.width,
      height: asset.height,
      background: null,
      nodes: [node],
    });
  }

  /** Adds a text box (centred on the artboard when no point is given) and opens it for typing. */
  addText(text: string, at?: Vec, edit = true) {
    const fill =
      this.options.ink ?? (isDark(this.doc.background) ? "#ffffff" : "#15161c");
    const size = Math.max(
      24,
      Math.round(Math.min(this.doc.width, this.doc.height) / 14),
    );
    const draft = textNode(text, { x: 0, y: 0, w: 10, h: 10 }, { size, fill });
    const w = naturalWidth(draft) + 2;
    const h = measureNode({ ...draft, w }).height;
    const p = at ?? vec(this.doc.width / 2, this.doc.height / 2);
    const node: TextNode = {
      ...draft,
      x: at ? p.x : p.x - w / 2,
      y: p.y - h / 2,
      w,
      h,
    };
    this.autoWidth.add(node.id);
    this.change((d) => addNodes(d, [node]));
    this.set({
      selection: [node.id],
      tool: "select",
      editing: edit ? node.id : null,
    });
    return node;
  }

  addShape(type: "rect" | "ellipse", box?: Box) {
    const size = Math.round(Math.min(this.doc.width, this.doc.height) / 4);
    const node = shapeNode(
      type,
      box ?? {
        x: (this.doc.width - size) / 2,
        y: (this.doc.height - size) / 2,
        w: size,
        h: size,
      },
      { fill: this.state.shapeFill },
    );
    this.change((d) => addNodes(d, [node]));
    this.set({ selection: [node.id], tool: "select" });
    return node;
  }

  /** Starts / ends typing in a text node. The React layer shows the text field. */
  editText = (id: string | null) =>
    this.set({ editing: id, selection: id ? [id] : this.state.selection });

  /** Called by the text field on every keystroke. */
  setText = (id: string, text: string) => {
    this.change((d) => {
      let doc = updateNode(d, id, {
        text,
        name: text.split("\n")[0].slice(0, 24) || "Text",
      } as Partial<CanvasNode>);
      if (this.autoWidth.has(id)) {
        const n = findNode(doc, id) as TextNode;
        const w = naturalWidth(n) + 2;
        doc = updateNode(doc, id, {
          w,
          x:
            n.align === "center"
              ? n.x + (n.w - w) / 2
              : n.align === "right"
                ? n.x + n.w - w
                : n.x,
        });
      }
      return fixText(doc, [id]);
    }, `text:${id}`);
  };

  finishEditing = () => {
    const id = this.state.editing;
    if (!id) return;
    const n = findNode(this.doc, id) as TextNode | undefined;
    this.set({ editing: null });
    this.history.seal();
    if (n && !n.text.trim()) {
      this.change((d) => removeNodes(d, [id]));
      this.set({ selection: [] });
    }
  };

  /** Shows `before` over the right part of the artboard for before/after comparison. */
  async setCompare(before: Blob | null, split = 0.5) {
    if (!before) {
      this.compareImage = null;
      this.set({ compare: null });
      return;
    }
    const a = await new AssetStore().add(before);
    this.compareImage = a.bitmap;
    this.set({ compare: split });
  }

  exportImage = (opts: ExportOpts = {}) =>
    exportDoc(this.doc, this.assets, opts);

  /* ───────────── camera ───────────── */

  fit = () => {
    const { w, h } = this.state.viewport;
    if (!w || !h) {
      this.set({ fitted: true });
      return;
    }
    const pad = Math.min(56, Math.max(16, Math.min(w, h) * 0.06));
    this.set({
      camera: fitBox(
        { x: 0, y: 0, w: this.doc.width, h: this.doc.height },
        w,
        h,
        pad,
        1,
      ),
      fitted: true,
    });
  };

  /** Fits the camera to the selection (or everything). */
  zoomToSelection = () => {
    const box = selectionBounds(
      this.selectedNodes.length ? this.selectedNodes : this.doc.nodes,
    );
    const { w, h } = this.state.viewport;
    if (box && w) this.set({ camera: fitBox(box, w, h, 64, 8), fitted: false });
  };

  zoomTo = (zoom: number, at?: Vec) => {
    const { w, h } = this.state.viewport;
    this.set({
      camera: zoomAt(this.state.camera, zoom, at ?? vec(w / 2, h / 2)),
      fitted: false,
    });
  };

  zoomIn = () => this.zoomTo(stepZoom(this.state.camera.zoom, 1));
  zoomOut = () => this.zoomTo(stepZoom(this.state.camera.zoom, -1));
  actualSize = () => this.zoomTo(1);

  /* ───────────── view binding ───────────── */

  /** Binds to a canvas element: input listeners, resize tracking and the draw loop. */
  attach(canvas: HTMLCanvasElement) {
    this.detach();
    this.canvas = canvas;
    this.ctx = canvas.getContext("2d");
    canvas.style.touchAction = "none";
    const on = <K extends keyof HTMLElementEventMap>(
      el: HTMLElement | Window,
      type: K,
      fn: (e: HTMLElementEventMap[K]) => void,
      opts?: AddEventListenerOptions,
    ) => {
      el.addEventListener(type, fn as EventListener, opts);
      this.cleanup.push(() =>
        el.removeEventListener(type, fn as EventListener, opts),
      );
    };
    on(canvas, "pointerdown", this.onPointerDown);
    on(canvas, "pointermove", this.onPointerMove);
    on(canvas, "pointerup", this.onPointerUp);
    on(canvas, "pointercancel", this.onPointerUp);
    on(
      canvas,
      "pointerleave",
      () => this.state.hover && this.set({ hover: null }),
    );
    on(canvas, "dblclick", this.onDoubleClick);
    on(canvas, "wheel", this.onWheel, { passive: false });
    on(canvas, "contextmenu", (e) => e.preventDefault());
    on(window, "keydown", this.onKeyDown);
    on(window, "keyup", this.onKeyUp);
    on(window, "paste", this.onPaste as (e: Event) => void);
    on(window, "blur", () => (this.space = false));
    const ro = new ResizeObserver(() => this.resize());
    ro.observe(canvas);
    this.cleanup.push(() => ro.disconnect());
    const mq = matchMedia(`(resolution: ${window.devicePixelRatio}dppx)`);
    const onDpr = () => this.resize();
    mq.addEventListener("change", onDpr);
    this.cleanup.push(() => mq.removeEventListener("change", onDpr));
    this.resize();
  }

  detach() {
    this.cleanup.forEach((f) => f());
    this.cleanup = [];
    cancelAnimationFrame(this.frame);
    this.frame = 0;
    this.canvas = null;
    this.ctx = null;
  }

  dispose() {
    this.detach();
    this.assets.dispose();
    this.listeners.clear();
  }

  private resize() {
    const c = this.canvas;
    if (!c) return;
    const r = c.getBoundingClientRect();
    this.dpr = window.devicePixelRatio || 1;
    c.width = Math.max(1, Math.round(r.width * this.dpr));
    c.height = Math.max(1, Math.round(r.height * this.dpr));
    const prev = this.state.viewport;
    this.state = { ...this.state, viewport: { w: r.width, h: r.height } };
    if (this.state.fitted) this.fit();
    else if (prev.w && prev.h) {
      // Keep the centre of the view steady when the panel resizes.
      this.set({
        camera: panBy(
          this.state.camera,
          (r.width - prev.w) / 2,
          (r.height - prev.h) / 2,
        ),
      });
    } else this.fit();
    this.render();
  }

  requestRender() {
    if (!this.ctx || this.frame) return;
    this.frame = requestAnimationFrame(() => {
      this.frame = 0;
      this.render();
    });
  }

  /* ───────────── input ───────────── */

  private screenPoint(e: { clientX: number; clientY: number }): Vec {
    const r = this.canvas!.getBoundingClientRect();
    return vec(e.clientX - r.left, e.clientY - r.top);
  }

  private worldPoint(e: { clientX: number; clientY: number }) {
    return toWorldPoint(this.state.camera, this.screenPoint(e));
  }

  /** Handle under a screen point, for the current selection. */
  private handleAt(s: Vec): Handle | null {
    const nodes = this.selectedNodes.filter((n) => !n.locked);
    if (!nodes.length || this.state.editing) return null;
    const cam = this.state.camera;
    let list: { handle: Handle; at: Vec }[];
    if (nodes.length === 1 && isLinear(nodes[0])) list = lineHandles(nodes[0]);
    else if (nodes.length === 1)
      list = frameHandles(
        nodes[0],
        nodes[0].rotation,
        ROTATE_OFFSET / cam.zoom,
      );
    else
      list = frameHandles(selectionBounds(nodes)!, 0, ROTATE_OFFSET / cam.zoom);
    if (nodes.length === 1 && nodes[0].type === "text")
      list = list.filter((h) => h.handle !== "n" && h.handle !== "s");
    for (const h of list)
      if (
        dist(toScreen(cam, h.at), s) <=
        HANDLE_HIT + (h.handle === "rotate" ? 3 : 0)
      )
        return h.handle;
    return null;
  }

  private onPointerDown = (e: PointerEvent) => {
    const canvas = this.canvas!;
    // Stops the follow-up mousedown from moving focus; a text field opened by
    // this press would otherwise lose it straight away.
    e.preventDefault();
    canvas.focus({ preventScroll: true });
    canvas.setPointerCapture(e.pointerId);
    const s = this.screenPoint(e);
    this.pointers.set(e.pointerId, s);
    if (this.pointers.size === 2) {
      this.endGesture(true);
      const [a, b] = [...this.pointers.values()];
      this.gesture = {
        kind: "pinch",
        d0: dist(a, b),
        mid0: vec((a.x + b.x) / 2, (a.y + b.y) / 2),
        cam: this.state.camera,
      };
      return;
    }
    if (this.pointers.size > 2) return;
    if (this.state.editing) this.finishEditing();
    const p = toWorldPoint(this.state.camera, s);
    const { tool } = this.state;
    const panning = e.button === 1 || tool === "hand" || this.space;
    if (this.options.readOnly || panning) {
      if (!panning && this.state.compare !== null && this.onArtboard(p)) {
        this.gesture = { kind: "split" };
        this.set({ compare: clamp(p.x / this.doc.width, 0, 1) });
        return;
      }
      this.gesture = { kind: "pan", start: s, cam: this.state.camera };
      this.updateCursor("grabbing");
      return;
    }
    if (e.button === 2) return;

    if (tool === "select") {
      const handle = this.handleAt(s);
      if (handle) return this.startHandle(handle, p);
      const hit = hitTest(this.doc.nodes, p, 4 / this.state.camera.zoom);
      if (hit) {
        let selection = this.state.selection;
        if (e.shiftKey || e.ctrlKey || e.metaKey) {
          selection = selection.includes(hit.id)
            ? selection.filter((id) => id !== hit.id)
            : [...selection, hit.id];
          this.set({ selection });
          if (!selection.includes(hit.id)) return;
        } else if (!selection.includes(hit.id)) {
          selection = [hit.id];
          this.set({ selection });
        }
        let base = this.doc;
        // Alt-drag leaves the originals and moves copies.
        if (e.altKey) {
          const r = duplicateNodes(base, selection, 0);
          this.live(r.doc, { selection: r.ids });
          selection = r.ids;
        }
        const originals = this.doc.nodes.filter(
          (n) => selection.includes(n.id) && !n.locked,
        );
        base = e.altKey ? base : this.doc;
        this.gesture = {
          kind: "move",
          start: p,
          originals,
          base,
          moved: false,
        };
        return;
      }
      if (e.pointerType === "touch") {
        this.gesture = { kind: "pan", start: s, cam: this.state.camera };
        this.set({ selection: [] });
        return;
      }
      const keep = e.shiftKey ? this.state.selection : [];
      this.gesture = { kind: "marquee", start: p, keep };
      this.set({ selection: keep, marquee: { x: p.x, y: p.y, w: 0, h: 0 } });
      return;
    }
    if (tool === "text") {
      const hit = hitTest(this.doc.nodes, p, 4 / this.state.camera.zoom);
      if (hit?.type === "text")
        this.set({ selection: [hit.id], editing: hit.id, tool: "select" });
      else this.addText("", p);
      return;
    }
    if (tool === "draw") {
      this.gesture = { kind: "draw", points: [p] };
      return;
    }
    this.gesture = { kind: "create", type: tool, start: p };
  };

  private startHandle(handle: Handle, p: Vec) {
    const originals = this.selectedNodes.filter((n) => !n.locked);
    const base = this.doc;
    if (handle === "p0" || handle === "p1") {
      this.gesture = {
        kind: "endpoint",
        which: handle,
        original: originals[0] as PathNode,
        base,
      };
      return;
    }
    const single = originals.length === 1 ? originals[0] : null;
    const frame = single
      ? { x: single.x, y: single.y, w: single.w, h: single.h }
      : selectionBounds(originals)!;
    if (handle === "rotate") {
      const pivot = center(frame);
      this.gesture = {
        kind: "rotate",
        pivot,
        a0: Math.atan2(p.y - pivot.y, p.x - pivot.x),
        originals,
        base,
      };
      this.updateCursor("grabbing");
      return;
    }
    for (const n of originals)
      if (handle === "e" || handle === "w") this.autoWidth.delete(n.id);
    this.gesture = {
      kind: "resize",
      handle,
      originals,
      frame,
      rotation: single ? single.rotation : 0,
      base,
    };
  }

  private onPointerMove = (e: PointerEvent) => {
    const s = this.screenPoint(e);
    if (this.pointers.has(e.pointerId)) this.pointers.set(e.pointerId, s);
    const g = this.gesture;
    const p = toWorldPoint(this.state.camera, s);
    if (!g) return this.hoverAt(s, p);
    const zoom = this.state.camera.zoom;
    const snapOn = this.state.snapping && !(e.ctrlKey || e.metaKey);

    switch (g.kind) {
      case "pan":
        this.set({
          camera: panBy(g.cam, s.x - g.start.x, s.y - g.start.y),
          fitted: false,
        });
        return;
      case "pinch": {
        const [a, b] = [...this.pointers.values()];
        if (!a || !b) return;
        const mid = vec((a.x + b.x) / 2, (a.y + b.y) / 2);
        const cam = zoomAt(
          g.cam,
          g.cam.zoom * (dist(a, b) / Math.max(1, g.d0)),
          g.mid0,
        );
        this.set({
          camera: panBy(cam, mid.x - g.mid0.x, mid.y - g.mid0.y),
          fitted: false,
        });
        return;
      }
      case "split":
        this.set({ compare: clamp(p.x / this.doc.width, 0, 1) });
        return;
      case "move": {
        let d = sub(p, g.start);
        if (!g.moved && Math.hypot(d.x, d.y) * zoom < 3) return;
        g.moved = true;
        if (e.shiftKey)
          d = Math.abs(d.x) > Math.abs(d.y) ? vec(d.x, 0) : vec(0, d.y);
        let guides: Guide[] = [];
        const frame = selectionBounds(g.originals);
        if (snapOn && frame) {
          const r = snapMove(
            { ...frame, x: frame.x + d.x, y: frame.y + d.y },
            this.snapTargets(g.originals),
            SNAP_PX / zoom,
          );
          d = vec(d.x + r.dx, d.y + r.dy);
          guides = r.guides;
        }
        const moved = new Map(
          g.originals.map((n) => [
            n.id,
            withBox(n, { x: n.x + d.x, y: n.y + d.y, w: n.w, h: n.h }),
          ]),
        );
        this.live(
          {
            ...this.doc,
            nodes: this.doc.nodes.map((n) => moved.get(n.id) ?? n),
          },
          { guides, readout: null },
        );
        return;
      }
      case "resize": {
        let q = p;
        let guides: Guide[] = [];
        if (snapOn && !g.rotation) {
          const targets = this.snapTargets(g.originals);
          const h = g.handle;
          const sx =
            h.includes("e") || h.includes("w")
              ? snapValue(q.x, snapLinesX(targets), SNAP_PX / zoom)
              : null;
          const sy =
            h.includes("n") || h.includes("s")
              ? snapValue(q.y, snapLinesY(targets), SNAP_PX / zoom)
              : null;
          q = vec(sx ?? q.x, sy ?? q.y);
          if (sx !== null)
            guides.push({ axis: "x", at: sx, from: -1e6, to: 1e6 });
          if (sy !== null)
            guides.push({ axis: "y", at: sy, from: -1e6, to: 1e6 });
          guides = guides.map((gd) =>
            gd.axis === "x"
              ? { ...gd, from: 0, to: this.doc.height }
              : { ...gd, from: 0, to: this.doc.width },
          );
        }
        const corner = g.handle.length === 2;
        const single = g.originals.length === 1 ? g.originals[0] : null;
        const prefersRatio =
          corner &&
          (!single || single.type === "image" || single.type === "text");
        const keepRatio = prefersRatio !== e.shiftKey;
        const box = resizeBox(g.frame, g.rotation, g.handle, q, {
          keepRatio,
          fromCenter: e.altKey,
          min: 2,
        });
        let nodes: CanvasNode[];
        if (single?.type === "text") {
          const t = single;
          const sideOnly = !corner;
          const size = sideOnly ? t.size : Math.max(4, t.size * (box.w / t.w));
          const next = { ...t, ...box, size } as TextNode;
          next.h = measureNode(next).height;
          nodes = [next];
        } else if (single) nodes = [withBox(single, box)];
        else nodes = scaleNodes(g.originals, g.frame, box);
        const map = new Map(nodes.map((n) => [n.id, n]));
        this.live(
          { ...this.doc, nodes: this.doc.nodes.map((n) => map.get(n.id) ?? n) },
          { guides, readout: `${Math.round(box.w)} × ${Math.round(box.h)}` },
        );
        return;
      }
      case "rotate": {
        const a = Math.atan2(p.y - g.pivot.y, p.x - g.pivot.x);
        const single = g.originals.length === 1 ? g.originals[0] : null;
        const startRot = single ? single.rotation : 0;
        const target = snapAngle(
          startRot + a - g.a0,
          e.shiftKey ? toRad(15) : null,
        );
        const delta = target - startRot;
        const nodes = rotateNodes(g.originals, g.pivot, delta);
        const map = new Map(nodes.map((n) => [n.id, n]));
        let deg = Math.round(toDeg(target));
        if (deg <= -180) deg += 360;
        this.live(
          { ...this.doc, nodes: this.doc.nodes.map((n) => map.get(n.id) ?? n) },
          { readout: `${deg}°` },
        );
        return;
      }
      case "endpoint": {
        let q = p;
        if (e.shiftKey) {
          const other = moveEndpoint(g.original, g.which, p);
          const fixed =
            g.which === "p0"
              ? vec(other.x + other.points[2], other.y + other.points[3])
              : vec(other.x + other.points[0], other.y + other.points[1]);
          const ang =
            Math.round(
              Math.atan2(p.y - fixed.y, p.x - fixed.x) / (Math.PI / 4),
            ) *
            (Math.PI / 4);
          const r = dist(p, fixed);
          q = vec(fixed.x + Math.cos(ang) * r, fixed.y + Math.sin(ang) * r);
        }
        const n = moveEndpoint(g.original, g.which, q);
        this.live(updateNode(this.doc, n.id, n));
        return;
      }
      case "marquee": {
        const box = boxFromPoints(g.start, p);
        const hits = this.doc.nodes
          .filter(
            (n) => n.visible && !n.locked && boxesIntersect(box, nodeBounds(n)),
          )
          .map((n) => n.id);
        this.set({
          marquee: box,
          selection: [...new Set([...g.keep, ...hits])],
        });
        return;
      }
      case "create": {
        let end = p;
        if (e.shiftKey) {
          const d = sub(p, g.start);
          if (g.type === "line" || g.type === "arrow") {
            const ang =
              Math.round(Math.atan2(d.y, d.x) / (Math.PI / 4)) * (Math.PI / 4);
            const r = Math.hypot(d.x, d.y);
            end = vec(
              g.start.x + Math.cos(ang) * r,
              g.start.y + Math.sin(ang) * r,
            );
          } else {
            const m = Math.max(Math.abs(d.x), Math.abs(d.y));
            end = vec(
              g.start.x + Math.sign(d.x || 1) * m,
              g.start.y + Math.sign(d.y || 1) * m,
            );
          }
        }
        const start =
          e.altKey && (g.type === "rect" || g.type === "ellipse")
            ? vec(2 * g.start.x - end.x, 2 * g.start.y - end.y)
            : g.start;
        const draft =
          g.type === "line" || g.type === "arrow"
            ? pathNode(g.type, [start.x, start.y, end.x, end.y], {
                ...this.state.pen,
              })
            : shapeNode(g.type, boxFromPoints(start, end), {
                fill: this.state.shapeFill,
              });
        this.set({
          draft,
          readout: `${Math.round(draft.w)} × ${Math.round(draft.h)}`,
        });
        return;
      }
      case "draw": {
        const last = g.points[g.points.length - 1];
        if (dist(last, p) * zoom < 1.5) return;
        g.points.push(p);
        this.set({
          draft: pathNode(
            "draw",
            g.points.flatMap((v) => [v.x, v.y]),
            { ...this.state.pen },
          ),
        });
        return;
      }
    }
  };

  private onPointerUp = (e: PointerEvent) => {
    this.pointers.delete(e.pointerId);
    if (this.gesture?.kind === "pinch") {
      if (this.pointers.size < 2) this.gesture = null;
      return;
    }
    this.endGesture(false);
    this.hoverAt(this.screenPoint(e), this.worldPoint(e));
  };

  private endGesture(cancelled: boolean) {
    const g = this.gesture;
    this.gesture = null;
    if (!g) return;
    switch (g.kind) {
      case "move":
      case "resize":
      case "rotate":
      case "endpoint":
        if (cancelled) this.live(g.base);
        else if (this.doc !== g.base) this.commit(g.base);
        else if (g.kind === "move" && !g.moved) this.live(g.base);
        break;
      case "create": {
        const d = this.state.draft;
        this.set({ draft: null });
        if (cancelled) break;
        const tiny = !d || Math.max(d.w, d.h) * this.state.camera.zoom < 4;
        const size = Math.round(Math.min(this.doc.width, this.doc.height) / 5);
        const node: CanvasNode =
          !tiny && d
            ? d
            : g.type === "line" || g.type === "arrow"
              ? pathNode(
                  g.type,
                  [
                    g.start.x - size / 2,
                    g.start.y,
                    g.start.x + size / 2,
                    g.start.y,
                  ],
                  { ...this.state.pen },
                )
              : shapeNode(
                  g.type,
                  {
                    x: g.start.x - size / 2,
                    y: g.start.y - size / 2,
                    w: size,
                    h: size,
                  },
                  { fill: this.state.shapeFill },
                );
        this.change((doc) => addNodes(doc, [node]));
        this.set({ selection: [node.id], tool: "select" });
        break;
      }
      case "draw": {
        this.set({ draft: null });
        if (cancelled) break;
        const pts = simplify(g.points, 0.6 / this.state.camera.zoom);
        const node = pathNode(
          "draw",
          (pts.length === 1 ? [pts[0], pts[0]] : pts).flatMap((v) => [
            v.x,
            v.y,
          ]),
          { ...this.state.pen },
        );
        this.change((doc) => addNodes(doc, [node]));
        break;
      }
    }
    this.set({ guides: [], marquee: null, readout: null });
    this.updateCursor();
  }

  private onArtboard(p: Vec) {
    return (
      p.x >= 0 && p.y >= 0 && p.x <= this.doc.width && p.y <= this.doc.height
    );
  }

  private hoverAt(s: Vec, p: Vec) {
    if (this.options.readOnly) {
      this.updateCursor(
        this.state.compare !== null && this.onArtboard(p)
          ? "ew-resize"
          : "grab",
      );
      return;
    }
    if (this.state.tool !== "select" || this.space) {
      this.updateCursor();
      return;
    }
    const handle = this.handleAt(s);
    if (handle) {
      const nodes = this.selectedNodes;
      this.updateCursor(
        handleCursor(handle, nodes.length === 1 ? nodes[0].rotation : 0),
      );
      if (this.state.hover) this.set({ hover: null });
      return;
    }
    const hit = hitTest(this.doc.nodes, p, 4 / this.state.camera.zoom);
    const hover = hit && !this.state.selection.includes(hit.id) ? hit.id : null;
    if (hover !== this.state.hover) this.set({ hover });
    this.updateCursor(hit ? "move" : "default");
  }

  private updateCursor(force?: string) {
    const c = this.canvas;
    if (!c) return;
    if (force) {
      c.style.cursor = force;
      return;
    }
    if (this.options.readOnly) c.style.cursor = "grab";
    else if (this.space || this.state.tool === "hand") c.style.cursor = "grab";
    else if (this.state.tool === "text") c.style.cursor = "text";
    else if (this.state.tool === "select") c.style.cursor = "default";
    else c.style.cursor = "crosshair";
  }

  private snapTargets(exclude: CanvasNode[]): Box[] {
    const skip = new Set(exclude.map((n) => n.id));
    const others = this.doc.nodes
      .filter((n) => n.visible && !skip.has(n.id))
      .slice(-150)
      .map(nodeBounds);
    return [{ x: 0, y: 0, w: this.doc.width, h: this.doc.height }, ...others];
  }

  private onDoubleClick = (e: MouseEvent) => {
    if (this.options.readOnly) {
      this.fit();
      return;
    }
    const hit = hitTest(
      this.doc.nodes,
      this.worldPoint(e),
      4 / this.state.camera.zoom,
    );
    if (hit?.type === "text")
      this.set({ selection: [hit.id], editing: hit.id, tool: "select" });
    else if (!hit) this.fit();
  };

  private onWheel = (e: WheelEvent) => {
    e.preventDefault();
    const s = this.screenPoint(e);
    const cam = this.state.camera;
    // Pinch on a trackpad arrives as ctrl+wheel; a mouse wheel moves in big whole steps.
    const mouseWheel =
      e.deltaMode === 1 ||
      (e.deltaX === 0 &&
        Math.abs(e.deltaY) >= 50 &&
        Number.isInteger(e.deltaY));
    if (e.ctrlKey || e.metaKey || mouseWheel) {
      const dy = e.deltaMode === 1 ? e.deltaY * 33 : e.deltaY;
      const factor = Math.exp(
        -clamp(dy, -100, 100) * (e.ctrlKey && !mouseWheel ? 0.01 : 0.0022),
      );
      this.set({ camera: zoomAt(cam, cam.zoom * factor, s), fitted: false });
    } else {
      const dx = e.shiftKey ? e.deltaY : e.deltaX;
      const dy = e.shiftKey ? 0 : e.deltaY;
      this.set({ camera: panBy(cam, -dx, -dy), fitted: false });
    }
  };

  /** Keyboard shortcuts work while the canvas (or nothing in particular) has focus. */
  private keyTarget(e: KeyboardEvent) {
    if (!this.canvas || isTextTarget(e.target)) return false;
    const t = e.target as Node | null;
    return (
      t === this.canvas ||
      t === document.body ||
      !!(t && this.canvas.parentElement?.contains(t))
    );
  }

  private onKeyDown = (e: KeyboardEvent) => {
    if (!this.keyTarget(e)) return;
    const mod = e.ctrlKey || e.metaKey;
    const k = e.key.toLowerCase();
    if (k === " " && !this.space) {
      this.space = true;
      this.updateCursor("grab");
      e.preventDefault();
      return;
    }
    if (mod && k === "0") return this.prevent(e, this.fit);
    if (k === "+" || k === "=") return this.prevent(e, this.zoomIn);
    if (k === "-" || k === "_") return this.prevent(e, this.zoomOut);
    if (!mod && k === "0") return this.prevent(e, this.fit);
    if (!mod && k === "1" && e.shiftKey) return this.prevent(e, this.fit);
    if (!mod && k === "1") return this.prevent(e, this.actualSize);
    if (!mod && k === "2" && e.shiftKey)
      return this.prevent(e, this.zoomToSelection);
    if (this.options.readOnly) return;
    if (mod && k === "z")
      return this.prevent(e, e.shiftKey ? this.redo : this.undo);
    if (mod && k === "y") return this.prevent(e, this.redo);
    if (mod && k === "a") return this.prevent(e, this.selectAll);
    if (mod && k === "d") return this.prevent(e, this.duplicate);
    if (mod && k === "c") return this.copy();
    if (mod && k === "x") {
      this.copy();
      return this.prevent(e, this.deleteSelection);
    }
    if (mod && k === "]") return this.prevent(e, () => this.order("front"));
    if (mod && k === "[") return this.prevent(e, () => this.order("back"));
    if (k === "]") return this.prevent(e, () => this.order("forward"));
    if (k === "[") return this.prevent(e, () => this.order("backward"));
    if (k === "delete" || k === "backspace")
      return this.prevent(e, this.deleteSelection);
    if (k === "escape") {
      if (this.gesture) this.endGesture(true);
      else this.set({ selection: [], tool: "select" });
      return;
    }
    if (k === "enter") {
      const n = this.selectedNodes[0];
      if (n?.type === "text") return this.prevent(e, () => this.editText(n.id));
    }
    if (k.startsWith("arrow") && this.state.selection.length) {
      const step = e.shiftKey ? 10 : 1;
      const dx = k === "arrowleft" ? -step : k === "arrowright" ? step : 0;
      const dy = k === "arrowup" ? -step : k === "arrowdown" ? step : 0;
      return this.prevent(e, () =>
        this.updateSelected(
          (n) => withBox(n, { x: n.x + dx, y: n.y + dy, w: n.w, h: n.h }),
          "nudge",
        ),
      );
    }
    if (mod || e.altKey) return;
    const tools: Record<string, Tool> = {
      v: "select",
      h: "hand",
      t: "text",
      r: "rect",
      o: "ellipse",
      l: "line",
      a: "arrow",
      p: "draw",
      b: "draw",
    };
    if (tools[k]) this.prevent(e, () => this.setTool(tools[k]));
  };

  private prevent(e: KeyboardEvent, fn: () => void) {
    e.preventDefault();
    fn();
  }

  private onKeyUp = (e: KeyboardEvent) => {
    if (e.key === " ") {
      this.space = false;
      this.updateCursor();
    }
  };

  private onPaste = (e: ClipboardEvent) => {
    if (this.options.readOnly || isTextTarget(e.target) || !this.canvas) return;
    const files = [...(e.clipboardData?.files ?? [])].filter((f) =>
      f.type.startsWith("image/"),
    );
    if (files.length) {
      e.preventDefault();
      for (const f of files) void this.addImage(f);
      return;
    }
    if (this.paste()) e.preventDefault();
  };

  /* ───────────── drawing ───────────── */

  private render() {
    const g = this.ctx;
    const c = this.canvas;
    if (!g || !c) return;
    const { doc, camera: cam, viewport } = this.state;
    const dpr = this.dpr;
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    g.clearRect(0, 0, viewport.w, viewport.h);

    const tl = toScreen(cam, vec(0, 0));
    const W = doc.width * cam.zoom;
    const H = doc.height * cam.zoom;

    // Artboard: soft shadow, then a checkerboard where it is transparent.
    g.save();
    g.shadowColor = "rgba(10, 12, 30, .35)";
    g.shadowBlur = 40 * dpr;
    g.shadowOffsetY = 14 * dpr;
    g.fillStyle = doc.background ?? "#ffffff";
    g.fillRect(tl.x, tl.y, W, H);
    g.restore();
    if (!doc.background) {
      // Only the visible part: a zoomed-in artboard can be far larger than the screen.
      const x0 = Math.max(tl.x, 0);
      const y0 = Math.max(tl.y, 0);
      const x1 = Math.min(tl.x + W, viewport.w);
      const y1 = Math.min(tl.y + H, viewport.h);
      if (x1 > x0 && y1 > y0) drawChecker(g, x0, y0, x1 - x0, y1 - y0);
    }

    const skip = this.state.editing ? new Set([this.state.editing]) : undefined;
    const world = (alpha = 1) => {
      g.save();
      g.translate(cam.x, cam.y);
      g.scale(cam.zoom, cam.zoom);
      g.globalAlpha = alpha;
      g.imageSmoothingEnabled = cam.zoom < 4;
      drawDoc(
        g,
        { ...doc, background: null },
        { assets: this.assets, pxScale: cam.zoom * dpr, skip },
      );
      g.restore();
    };

    // Content outside the artboard shows faintly while editing.
    if (
      !this.options.readOnly &&
      doc.nodes.some((n) => !insideArtboard(n, doc))
    ) {
      g.save();
      g.beginPath();
      g.rect(0, 0, viewport.w, viewport.h);
      g.rect(tl.x, tl.y, W, H);
      g.clip("evenodd");
      world(0.28);
      g.restore();
    }
    g.save();
    g.beginPath();
    g.rect(tl.x, tl.y, W, H);
    g.clip();
    world();
    if (this.state.compare !== null && this.compareImage) {
      const x = tl.x + W * this.state.compare;
      g.beginPath();
      g.rect(x, tl.y, tl.x + W - x, H);
      g.clip();
      g.imageSmoothingEnabled = cam.zoom < 4;
      g.drawImage(this.compareImage, tl.x, tl.y, W, H);
    }
    g.restore();

    if (this.state.draft) {
      g.save();
      g.translate(cam.x, cam.y);
      g.scale(cam.zoom, cam.zoom);
      drawNode(g, this.state.draft, {
        assets: this.assets,
        pxScale: cam.zoom * dpr,
      });
      g.restore();
    }

    this.drawOverlay(g);
  }

  private drawOverlay(g: Ctx) {
    const { camera: cam, doc } = this.state;
    const accent = this.options.accent ?? "#6c5ce7";
    const toS = (p: Vec) => toScreen(cam, p);
    const poly = (pts: Vec[]) => {
      g.beginPath();
      pts.forEach((p, i) => (i ? g.lineTo(p.x, p.y) : g.moveTo(p.x, p.y)));
      g.closePath();
    };
    g.save();
    g.lineWidth = 1;
    g.setLineDash([]);

    if (this.state.compare !== null && this.compareImage) {
      const x = toS(vec(doc.width * this.state.compare, 0)).x;
      const y0 = toS(vec(0, 0)).y;
      const y1 = toS(vec(0, doc.height)).y;
      g.strokeStyle = "#fff";
      g.lineWidth = 2;
      g.shadowColor = "rgba(0,0,0,.4)";
      g.shadowBlur = 6;
      g.beginPath();
      g.moveTo(x, y0);
      g.lineTo(x, y1);
      g.stroke();
      const my = (y0 + y1) / 2;
      g.fillStyle = accent;
      g.beginPath();
      g.arc(x, my, 16, 0, Math.PI * 2);
      g.fill();
      g.shadowColor = "transparent";
      g.fillStyle = "#fff";
      g.beginPath();
      g.moveTo(x - 9, my);
      g.lineTo(x - 3, my - 5);
      g.lineTo(x - 3, my + 5);
      g.moveTo(x + 9, my);
      g.lineTo(x + 3, my - 5);
      g.lineTo(x + 3, my + 5);
      g.fill();
    }

    if (this.options.readOnly) {
      g.restore();
      return;
    }

    const hover = this.state.hover ? findNode(doc, this.state.hover) : null;
    if (hover) {
      g.strokeStyle = accent;
      g.lineWidth = 1.5;
      poly(corners(hover, hover.rotation).map(toS));
      g.stroke();
    }

    const nodes = this.selectedNodes;
    if (nodes.length && !this.gesture?.kind.startsWith("marquee")) {
      g.strokeStyle = accent;
      g.lineWidth = 1.5;
      if (nodes.length > 1)
        for (const n of nodes) {
          poly(corners(n, n.rotation).map(toS));
          g.stroke();
        }
      const locked = nodes.every((n) => n.locked);
      const single = nodes.length === 1 ? nodes[0] : null;
      if (single && isLinear(single)) {
        if (!locked)
          for (const h of lineHandles(single))
            drawHandle(g, toS(h.at), accent, true);
      } else {
        const frame = single ? single : selectionBounds(nodes)!;
        const rot = single ? single.rotation : 0;
        if (nodes.length > 1) g.setLineDash([4, 3]);
        poly(corners(frame, rot).map(toS));
        g.stroke();
        g.setLineDash([]);
        if (!locked && !this.state.editing) {
          let hs = frameHandles(frame, rot, ROTATE_OFFSET / cam.zoom);
          if (single?.type === "text")
            hs = hs.filter((h) => h.handle !== "n" && h.handle !== "s");
          const top = hs.find((h) => h.handle === "n") ?? { at: center(frame) };
          const rh = hs.find((h) => h.handle === "rotate")!;
          g.beginPath();
          const a = toS(
            single?.type === "text"
              ? frameHandles(frame, rot, 0).find((h) => h.handle === "n")!.at
              : top.at,
          );
          const b = toS(rh.at);
          g.moveTo(a.x, a.y);
          g.lineTo(b.x, b.y);
          g.stroke();
          for (const h of hs)
            drawHandle(g, toS(h.at), accent, h.handle === "rotate");
        }
      }
    }

    if (this.state.marquee) {
      const m = this.state.marquee;
      const a = toS(vec(m.x, m.y));
      g.fillStyle = hexAlpha(accent, 0.1);
      g.strokeStyle = accent;
      g.fillRect(a.x, a.y, m.w * cam.zoom, m.h * cam.zoom);
      g.strokeRect(a.x + 0.5, a.y + 0.5, m.w * cam.zoom, m.h * cam.zoom);
    }

    g.strokeStyle = "#ff2e88";
    g.lineWidth = 1;
    for (const gd of this.state.guides) {
      g.beginPath();
      if (gd.axis === "x") {
        const a = toS(vec(gd.at, gd.from));
        const b = toS(vec(gd.at, gd.to));
        g.moveTo(Math.round(a.x) + 0.5, a.y);
        g.lineTo(Math.round(b.x) + 0.5, b.y);
      } else {
        const a = toS(vec(gd.from, gd.at));
        const b = toS(vec(gd.to, gd.at));
        g.moveTo(a.x, Math.round(a.y) + 0.5);
        g.lineTo(b.x, Math.round(b.y) + 0.5);
      }
      g.stroke();
    }

    const readout = this.state.readout;
    const anchor =
      this.state.draft ??
      (nodes.length ? (nodes.length === 1 ? nodes[0] : null) : null);
    if (readout && (anchor || nodes.length)) {
      const b = anchor ? nodeBounds(anchor) : selectionBounds(nodes)!;
      const at = toS(vec(b.x + b.w / 2, b.y + b.h));
      g.font = "600 11px Inter, system-ui, sans-serif";
      const w = g.measureText(readout).width + 14;
      g.fillStyle = accent;
      roundRect(g, at.x - w / 2, at.y + 10, w, 20, 10);
      g.fill();
      g.fillStyle = "#fff";
      g.textAlign = "center";
      g.textBaseline = "middle";
      g.fillText(readout, at.x, at.y + 20);
    }
    g.restore();
  }
}

/* ───────────── helpers ───────────── */

/** Re-measures the height of text nodes among `ids`. */
function fixText(doc: CanvasDoc, ids: string[]): CanvasDoc {
  const set = new Set(ids);
  if (!doc.nodes.some((n) => n.type === "text" && set.has(n.id))) return doc;
  return {
    ...doc,
    nodes: doc.nodes.map((n) =>
      n.type === "text" && set.has(n.id)
        ? { ...n, h: measureNode(n).height }
        : n,
    ),
  };
}

function insideArtboard(n: CanvasNode, doc: CanvasDoc) {
  const b = nodeBounds(n);
  return (
    b.x >= -0.5 &&
    b.y >= -0.5 &&
    b.x + b.w <= doc.width + 0.5 &&
    b.y + b.h <= doc.height + 0.5
  );
}

function isDark(color: string | null) {
  if (!color) return false;
  const m = /^#?([0-9a-f]{6})$/i.exec(color.trim());
  if (!m) return false;
  const v = parseInt(m[1], 16);
  const lum =
    0.2126 * ((v >> 16) & 255) + 0.7152 * ((v >> 8) & 255) + 0.0722 * (v & 255);
  return lum < 128;
}

function hexAlpha(hex: string, a: number) {
  const m = /^#?([0-9a-f]{6})$/i.exec(hex);
  if (!m) return hex;
  const v = parseInt(m[1], 16);
  return `rgba(${(v >> 16) & 255}, ${(v >> 8) & 255}, ${v & 255}, ${a})`;
}

function roundRect(
  g: Ctx,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
) {
  g.beginPath();
  g.roundRect(x, y, w, h, r);
}

function drawHandle(g: Ctx, p: Vec, accent: string, round: boolean) {
  g.fillStyle = "#fff";
  g.strokeStyle = accent;
  g.lineWidth = 1.5;
  g.beginPath();
  if (round) g.arc(p.x, p.y, 5, 0, Math.PI * 2);
  else g.roundRect(p.x - 4.5, p.y - 4.5, 9, 9, 2);
  g.fill();
  g.stroke();
}

function drawChecker(g: Ctx, x: number, y: number, w: number, h: number) {
  const size = 10;
  g.save();
  g.beginPath();
  g.rect(x, y, w, h);
  g.clip();
  g.fillStyle = "#ffffff";
  g.fillRect(x, y, w, h);
  g.fillStyle = "#e7e9f0";
  const x0 = Math.floor(x / size) * size;
  const y0 = Math.floor(y / size) * size;
  for (let yy = y0; yy < y + h; yy += size)
    for (
      let xx = x0 + (((yy - y0) / size) % 2) * size;
      xx < x + w;
      xx += size * 2
    )
      g.fillRect(xx, yy, size, size);
  g.restore();
}
