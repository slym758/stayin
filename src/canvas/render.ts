/** Drawing documents onto a 2D context: shared by the live view and by export. */

import type { AssetStore } from "./assets";
import { center } from "./math";
import { fontString, layoutText } from "./text";
import {
  NEUTRAL_FILTERS,
  type CanvasDoc,
  type CanvasNode,
  type Filters,
  type PathNode,
  type TextNode,
} from "./types";

export type Ctx = CanvasRenderingContext2D | OffscreenCanvasRenderingContext2D;

export interface DrawOpts {
  assets: AssetStore;
  /**
   * Device px per world px. Shadows and filters work in device pixels, so
   * they are scaled by this to look the same at every zoom and export size.
   */
  pxScale: number;
  /** Nodes not to draw (e.g. text being edited in an overlay). */
  skip?: Set<string>;
}

export function filterString(f: Filters, pxScale: number) {
  const parts: string[] = [];
  if (f.brightness !== 100) parts.push(`brightness(${f.brightness}%)`);
  if (f.contrast !== 100) parts.push(`contrast(${f.contrast}%)`);
  if (f.saturate !== 100) parts.push(`saturate(${f.saturate}%)`);
  if (f.grayscale) parts.push(`grayscale(${f.grayscale}%)`);
  if (f.sepia) parts.push(`sepia(${f.sepia}%)`);
  if (f.invert) parts.push(`invert(${f.invert}%)`);
  if (f.hue) parts.push(`hue-rotate(${f.hue}deg)`);
  if (f.blur) parts.push(`blur(${f.blur * pxScale}px)`);
  return parts.join(" ") || "none";
}

export function roundRectPath(
  g: Ctx,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
) {
  const rr = Math.max(0, Math.min(r, w / 2, h / 2));
  g.beginPath();
  if (!rr) {
    g.rect(x, y, w, h);
    return;
  }
  g.moveTo(x + rr, y);
  g.arcTo(x + w, y, x + w, y + h, rr);
  g.arcTo(x + w, y + h, x, y + h, rr);
  g.arcTo(x, y + h, x, y, rr);
  g.arcTo(x, y, x + w, y, rr);
  g.closePath();
}

function applyStroke(
  g: Ctx,
  s: { color: string; width: number; dash?: boolean },
) {
  g.strokeStyle = s.color;
  g.lineWidth = s.width;
  g.setLineDash(s.dash ? [s.width * 3, s.width * 2] : []);
}

function tracePath(g: Ctx, n: PathNode) {
  const p = n.points;
  g.beginPath();
  g.moveTo(p[0], p[1]);
  if (n.type === "draw" && p.length > 4) {
    // Smooth freehand strokes through the midpoints.
    for (let i = 2; i < p.length - 2; i += 2) {
      const mx = (p[i] + p[i + 2]) / 2;
      const my = (p[i + 1] + p[i + 3]) / 2;
      g.quadraticCurveTo(p[i], p[i + 1], mx, my);
    }
    g.lineTo(p[p.length - 2], p[p.length - 1]);
  } else {
    for (let i = 2; i < p.length; i += 2) g.lineTo(p[i], p[i + 1]);
    if (p.length === 2) g.lineTo(p[0] + 0.01, p[1]);
  }
}

function drawArrowHead(g: Ctx, n: PathNode) {
  const p = n.points;
  const x1 = p[p.length - 2];
  const y1 = p[p.length - 1];
  const x0 = p[p.length - 4];
  const y0 = p[p.length - 3];
  const a = Math.atan2(y1 - y0, x1 - x0);
  const size = Math.max(10, n.stroke.width * 3.2);
  g.setLineDash([]);
  g.beginPath();
  g.moveTo(x1, y1);
  g.lineTo(x1 - size * Math.cos(a - 0.45), y1 - size * Math.sin(a - 0.45));
  g.lineTo(x1 - size * Math.cos(a + 0.45), y1 - size * Math.sin(a + 0.45));
  g.closePath();
  g.fillStyle = n.stroke.color;
  g.fill();
}

function drawText(g: Ctx, n: TextNode) {
  g.font = fontString(n);
  g.textBaseline = "alphabetic";
  const native = "letterSpacing" in g;
  if (native)
    (g as CanvasRenderingContext2D).letterSpacing = `${n.letterSpacing}px`;
  const measure = (s: string) => g.measureText(s).width;
  const layout = layoutText(native ? measure : measure, {
    ...n,
    letterSpacing: native ? 0 : n.letterSpacing,
  });
  if (n.background) {
    const pad = n.background.padding;
    g.fillStyle = n.background.color;
    roundRectPath(
      g,
      -pad,
      -pad,
      n.w + pad * 2,
      layout.height + pad * 2,
      n.background.radius,
    );
    g.fill();
  }
  // Baseline sits about 80% down each line box.
  const ascent = n.size * 0.8 + (layout.lineHeight - n.size) / 2;
  layout.lines.forEach((line, i) => {
    const x =
      n.align === "left"
        ? 0
        : n.align === "center"
          ? (n.w - line.width) / 2
          : n.w - line.width;
    const y = i * layout.lineHeight + ascent;
    const paint = (fn: (s: string, x: number, y: number) => void) => {
      if (native || !n.letterSpacing) fn(line.text, x, y);
      else {
        let cx = x;
        for (const ch of line.text) {
          fn(ch, cx, y);
          cx += measure(ch) + n.letterSpacing;
        }
      }
    };
    if (n.stroke && n.stroke.width > 0) {
      g.lineJoin = "round";
      g.strokeStyle = n.stroke.color;
      g.lineWidth = n.stroke.width * 2;
      g.setLineDash([]);
      paint((s, px, py) => g.strokeText(s, px, py));
    }
    g.fillStyle = n.fill;
    paint((s, px, py) => g.fillText(s, px, py));
  });
  if (native) (g as CanvasRenderingContext2D).letterSpacing = "0px";
}

/** Draws one node; the context must already be in world coordinates. */
export function drawNode(g: Ctx, n: CanvasNode, o: DrawOpts) {
  if (!n.visible || n.opacity <= 0) return;
  const c = center(n);
  g.save();
  g.globalAlpha *= n.opacity;
  g.globalCompositeOperation = n.blend;
  g.translate(c.x, c.y);
  if (n.rotation) g.rotate(n.rotation);
  if (n.flipX || n.flipY) g.scale(n.flipX ? -1 : 1, n.flipY ? -1 : 1);
  g.translate(-n.w / 2, -n.h / 2);
  if (n.shadow) {
    g.shadowColor = n.shadow.color;
    g.shadowBlur = n.shadow.blur * o.pxScale;
    // Shadow offsets ignore the transform, so undo flips for them.
    g.shadowOffsetX = n.shadow.x * o.pxScale;
    g.shadowOffsetY = n.shadow.y * o.pxScale;
  }
  g.lineCap = "round";
  g.lineJoin = "round";

  switch (n.type) {
    case "image": {
      const a = o.assets.get(n.asset);
      if (!a) {
        g.fillStyle = "rgba(127,127,127,.25)";
        g.fillRect(0, 0, n.w, n.h);
        break;
      }
      if (n.radius) {
        roundRectPath(g, 0, 0, n.w, n.h, n.radius);
        // Draw the shadow from the clip shape, then the image without one.
        if (n.shadow) {
          g.fillStyle = "#000";
          g.fill();
          g.shadowColor = "transparent";
        }
        g.clip();
      }
      const f = filterString(n.filters ?? NEUTRAL_FILTERS, o.pxScale);
      if (f !== "none") g.filter = f;
      g.imageSmoothingQuality = "high";
      g.drawImage(a.bitmap, 0, 0, n.w, n.h);
      g.filter = "none";
      if (n.stroke && n.stroke.width > 0) {
        g.shadowColor = "transparent";
        applyStroke(g, n.stroke);
        roundRectPath(
          g,
          n.stroke.width / 2,
          n.stroke.width / 2,
          n.w - n.stroke.width,
          n.h - n.stroke.width,
          n.radius,
        );
        g.stroke();
      }
      break;
    }
    case "rect":
    case "ellipse": {
      g.beginPath();
      if (n.type === "rect") roundRectPath(g, 0, 0, n.w, n.h, n.radius);
      else g.ellipse(n.w / 2, n.h / 2, n.w / 2, n.h / 2, 0, 0, Math.PI * 2);
      if (n.fill) {
        g.fillStyle = n.fill;
        g.fill();
      }
      if (n.stroke && n.stroke.width > 0) {
        if (n.fill) g.shadowColor = "transparent";
        applyStroke(g, n.stroke);
        g.stroke();
      }
      break;
    }
    case "line":
    case "arrow":
    case "draw": {
      applyStroke(g, n.stroke);
      tracePath(g, n);
      g.stroke();
      if (n.type === "arrow" && n.points.length >= 4) drawArrowHead(g, n);
      break;
    }
    case "text":
      drawText(g, n);
      break;
  }
  g.restore();
}

/** Draws the whole document at world scale: background, then every node. */
export function drawDoc(g: Ctx, doc: CanvasDoc, o: DrawOpts) {
  if (doc.background) {
    g.fillStyle = doc.background;
    g.fillRect(0, 0, doc.width, doc.height);
  }
  for (const n of doc.nodes) if (!o.skip?.has(n.id)) drawNode(g, n, o);
}
