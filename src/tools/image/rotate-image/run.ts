import { defineRun } from "@/core/define";
import { renameFor } from "@/core/files";
import { resolveFormat } from "../_lib/canvas";
import { decodeImage, encodeCanvas } from "@/core/imaging";

export type Angle = 0 | 90 | 180 | 270;

/** Output size after rotating by a multiple of 90°. */
export function rotatedSize(w: number, h: number, angle: Angle) {
  return angle === 90 || angle === 270
    ? { width: h, height: w }
    : { width: w, height: h };
}

export default defineRun<{ angle: Angle; flipH: boolean; flipV: boolean }>({
  defaults: { angle: 90, flipH: false, flipV: false },
  async run(files, { angle, flipH, flipV }, ctx) {
    const out: File[] = [];
    for (const [i, file] of files.entries()) {
      const bitmap = await decodeImage(file);
      try {
        const { width, height } = rotatedSize(
          bitmap.width,
          bitmap.height,
          angle,
        );
        const canvas = new OffscreenCanvas(width, height);
        const g = canvas.getContext("2d")!;
        g.translate(width / 2, height / 2);
        g.rotate((angle * Math.PI) / 180);
        g.scale(flipH ? -1 : 1, flipV ? -1 : 1);
        g.drawImage(bitmap, -bitmap.width / 2, -bitmap.height / 2);
        const type = resolveFormat("keep", file.type);
        const blob = await encodeCanvas(canvas, type, 0.95);
        out.push(
          new File([blob], renameFor(file.name, blob.type, "-rotated"), {
            type: blob.type,
          }),
        );
      } finally {
        bitmap.close();
      }
      ctx?.onProgress?.((i + 1) / files.length);
    }
    return out;
  },
});
