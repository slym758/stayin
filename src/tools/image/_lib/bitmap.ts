import { renameFor } from "@/core/files";
import type { Img } from "./pixels";
import { decodeImage, encodeCanvas } from "@/core/imaging";

/** Encodable output for an input type: keep JPG/WebP, everything else becomes PNG (keeps transparency). */
export function outputType(inputType: string): string {
  return inputType === "image/jpeg" || inputType === "image/webp"
    ? inputType
    : "image/png";
}

/** Decode a file into raw pixels. Works in workers (OffscreenCanvas). */
export async function readPixels(file: Blob): Promise<Img> {
  const bitmap = await decodeImage(file);
  try {
    const canvas = new OffscreenCanvas(bitmap.width, bitmap.height);
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    if (!ctx) throw new Error("Canvas is not available in this browser");
    ctx.drawImage(bitmap, 0, 0);
    const { data } = ctx.getImageData(0, 0, bitmap.width, bitmap.height);
    return { data, width: bitmap.width, height: bitmap.height };
  } finally {
    bitmap.close();
  }
}

export async function writePixels(
  img: Img,
  type: string,
  name: string,
  suffix: string,
  quality = 0.92,
): Promise<File> {
  const canvas = new OffscreenCanvas(img.width, img.height);
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas is not available in this browser");
  const data = new ImageData(img.width, img.height);
  data.data.set(img.data);
  if (type === "image/jpeg") {
    // JPEG has no transparency: composite onto white first.
    const tmp = new OffscreenCanvas(img.width, img.height);
    tmp.getContext("2d")!.putImageData(data, 0, 0);
    ctx.fillStyle = "#fff";
    ctx.fillRect(0, 0, img.width, img.height);
    ctx.drawImage(tmp, 0, 0);
  } else ctx.putImageData(data, 0, 0);
  const blob = await encodeCanvas(canvas, type, quality);
  return new File([blob], renameFor(name, blob.type, suffix), {
    type: blob.type,
  });
}
