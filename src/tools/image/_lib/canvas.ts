import { renameFor } from "@/core/files";
import { encodeCanvas } from "@/core/imaging";

export type OutputFormat = "keep" | "image/webp" | "image/jpeg" | "image/png";

const ENCODABLE = ["image/jpeg", "image/png", "image/webp"];

/** Pick the output type: keep the original when the browser can encode it. */
export function resolveFormat(format: OutputFormat, inputType: string): string {
  if (format !== "keep") return format;
  return ENCODABLE.includes(inputType) ? inputType : "image/png";
}

/** Largest size that fits inside maxW × maxH without changing the aspect ratio or upscaling. */
export function fitSize(
  w: number,
  h: number,
  maxW: number,
  maxH: number,
): { width: number; height: number } {
  const scale = Math.min(1, maxW / w, maxH / h);
  return {
    width: Math.max(1, Math.round(w * scale)),
    height: Math.max(1, Math.round(h * scale)),
  };
}

/** Draw a bitmap at the given size and encode it. Works on the main thread and in workers. */
export async function encodeImage(
  source: ImageBitmap,
  width: number,
  height: number,
  type: string,
  quality: number,
  name: string,
  suffix = "",
): Promise<File> {
  const canvas = new OffscreenCanvas(width, height);
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas is not available in this browser");
  if (type === "image/jpeg") {
    // JPEG has no transparency: paint white instead of black behind it.
    ctx.fillStyle = "#fff";
    ctx.fillRect(0, 0, width, height);
  }
  ctx.imageSmoothingQuality = "high";
  ctx.drawImage(source, 0, 0, width, height);
  const blob = await encodeCanvas(canvas, type, quality);
  return new File([blob], renameFor(name, blob.type, suffix), {
    type: blob.type,
  });
}
