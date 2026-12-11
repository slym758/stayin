/** Renders a document to an image file at full (or scaled) resolution, without any editing overlays. */

import type { AssetStore } from "./assets";
import { drawDoc } from "./render";
import type { CanvasDoc } from "./types";

export type ExportType = "image/png" | "image/jpeg" | "image/webp";

export interface ExportOpts {
  type?: ExportType;
  /** 0–1, for JPEG and WebP */
  quality?: number;
  /** 2 = twice the artboard size */
  scale?: number;
  /** Fill for formats without transparency when the artboard is transparent. */
  matte?: string;
}

export async function exportDoc(
  doc: CanvasDoc,
  assets: AssetStore,
  opts: ExportOpts = {},
): Promise<Blob> {
  const type = opts.type ?? "image/png";
  const scale = opts.scale ?? 1;
  const w = Math.max(1, Math.round(doc.width * scale));
  const h = Math.max(1, Math.round(doc.height * scale));
  const canvas =
    typeof OffscreenCanvas !== "undefined"
      ? new OffscreenCanvas(w, h)
      : Object.assign(document.createElement("canvas"), {
          width: w,
          height: h,
        });
  const g = canvas.getContext("2d") as
    CanvasRenderingContext2D | OffscreenCanvasRenderingContext2D | null;
  if (!g) throw new Error("canvas-unavailable");
  if (type === "image/jpeg" && !doc.background) {
    g.fillStyle = opts.matte ?? "#ffffff";
    g.fillRect(0, 0, w, h);
  }
  g.scale(scale, scale);
  drawDoc(g, doc, { assets, pxScale: scale });
  const quality = opts.quality ?? 0.92;
  if ("convertToBlob" in canvas) return canvas.convertToBlob({ type, quality });
  return new Promise((resolve, reject) =>
    (canvas as HTMLCanvasElement).toBlob(
      (b) => (b ? resolve(b) : reject(new Error("export-failed"))),
      type,
      quality,
    ),
  );
}

/** File name with the right extension for an export type. */
export function exportName(base: string, type: ExportType) {
  const ext = type === "image/jpeg" ? "jpg" : type.split("/")[1];
  return `${base.replace(/\.[^.]+$/, "")}.${ext}`;
}
