import { renameFor } from "@/core/files";
import { decodeImage, encodeCanvas } from "@/core/imaging";

export type Ctx2D = OffscreenCanvasRenderingContext2D;

/** A drawing surface that works in workers and on the main thread. */
export function surface(
  width: number,
  height: number,
): { canvas: OffscreenCanvas; g: Ctx2D } {
  const canvas = new OffscreenCanvas(
    Math.max(1, Math.round(width)),
    Math.max(1, Math.round(height)),
  );
  const g = canvas.getContext("2d");
  if (!g) throw new Error("Canvas is not available in this browser");
  g.imageSmoothingQuality = "high";
  return { canvas, g };
}

export async function save(
  canvas: OffscreenCanvas,
  type: string,
  name: string,
  suffix = "",
  quality = 0.92,
): Promise<File> {
  const blob = await encodeCanvas(canvas, type, quality);
  return new File([blob], renameFor(name, blob.type, suffix), {
    type: blob.type,
  });
}

/** Rounded rectangle path; radius is clamped so it never exceeds half a side. */
export function roundRectPath(
  g: Ctx2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
) {
  const rr = Math.max(0, Math.min(r, w / 2, h / 2));
  g.beginPath();
  g.moveTo(x + rr, y);
  g.arcTo(x + w, y, x + w, y + h, rr);
  g.arcTo(x + w, y + h, x, y + h, rr);
  g.arcTo(x, y + h, x, y, rr);
  g.arcTo(x, y, x + w, y, rr);
  g.closePath();
}

/** Transparency means PNG; otherwise keep a lossy input lossy. */
export function pickType(
  inputs: { type: string }[],
  transparent: boolean,
): string {
  if (transparent) return "image/png";
  return inputs.every((f) => f.type === "image/jpeg")
    ? "image/jpeg"
    : inputs.every((f) => f.type === "image/webp")
      ? "image/webp"
      : "image/png";
}

/** Draw a square master icon: the image is centred and fitted (contain) or cropped (cover). */
export function squareIcon(
  src: CanvasImageSource & { width: number; height: number },
  size: number,
  mode: "cover" | "contain",
  background: string | null,
  radius = 0,
): OffscreenCanvas {
  const { canvas, g } = surface(size, size);
  if (radius > 0) {
    roundRectPath(g, 0, 0, size, size, radius * size);
    g.clip();
  }
  if (background) {
    g.fillStyle = background;
    g.fillRect(0, 0, size, size);
  }
  const s =
    mode === "cover"
      ? Math.max(size / src.width, size / src.height)
      : Math.min(size / src.width, size / src.height);
  const w = src.width * s;
  const h = src.height * s;
  g.drawImage(src, (size - w) / 2, (size - h) / 2, w, h);
  return canvas;
}

export async function pngBytes(canvas: OffscreenCanvas): Promise<Uint8Array> {
  return new Uint8Array(
    await (await canvas.convertToBlob({ type: "image/png" })).arrayBuffer(),
  );
}

/** Downscale in halving steps for clean small icons (one big jump looks jagged). */
export function stepDown(src: OffscreenCanvas, size: number): OffscreenCanvas {
  let cur = src;
  while (cur.width / 2 >= size) {
    const { canvas, g } = surface(cur.width / 2, cur.height / 2);
    g.drawImage(cur, 0, 0, canvas.width, canvas.height);
    cur = canvas;
  }
  const { canvas, g } = surface(size, size);
  g.drawImage(cur, 0, 0, size, size);
  return canvas;
}

/** Run `fn` for every image with its decoded bitmap, report progress, close bitmaps. */
export async function eachImage(
  files: File[],
  ctx: { onProgress?: (f: number) => void; signal?: AbortSignal } | undefined,
  fn: (bitmap: ImageBitmap, file: File) => Promise<File | File[]>,
): Promise<File[]> {
  const out: File[] = [];
  for (const [i, file] of files.entries()) {
    ctx?.signal?.throwIfAborted();
    const bitmap = await decodeImage(file);
    try {
      const r = await fn(bitmap, file);
      out.push(...(Array.isArray(r) ? r : [r]));
    } finally {
      bitmap.close();
    }
    ctx?.onProgress?.((i + 1) / files.length);
  }
  return out;
}

/** Decode every image first (layouts need all sizes up front). Caller closes them. */
export async function decodeAll(files: File[]): Promise<ImageBitmap[]> {
  return Promise.all(files.map((f) => decodeImage(f)));
}

/** "Kedi Foto (1).png" → "kedi-foto-1" — safe for CSS class names and file names. */
export function slugName(name: string): string {
  return (
    name
      .replace(/\.[^.]+$/, "")
      .toLowerCase()
      .normalize("NFKD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/ı/g, "i")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "") || "image"
  );
}
