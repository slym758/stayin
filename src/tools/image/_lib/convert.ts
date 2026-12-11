import { defineRun } from "@/core/define";
import {
  encodeImage,
  fitSize,
  resolveFormat,
  type OutputFormat,
} from "./canvas";
import { decodeImage } from "@/core/imaging";

export type Target = "image/png" | "image/jpeg" | "image/webp";

/** Fixed-target converter (JPG → PNG and friends): one option, the quality of lossy targets. */
export function convertRun(to: Target) {
  return defineRun<{ quality: number }>({
    defaults: { quality: 0.92 },
    async run(files, { quality }, ctx) {
      const out: File[] = [];
      for (const [i, file] of files.entries()) {
        const bitmap = await decodeImage(file);
        try {
          out.push(
            await encodeImage(
              bitmap,
              bitmap.width,
              bitmap.height,
              to,
              quality,
              file.name,
            ),
          );
        } finally {
          bitmap.close();
        }
        ctx?.onProgress?.((i + 1) / files.length);
      }
      return out;
    },
  });
}

export interface BatchOptions {
  /** Longest side in pixels; 0 keeps the original size. */
  maxSide: number;
  format: OutputFormat;
  quality: number;
  suffix: string;
}

/** Resize (never upscale), convert and compress in one pass. */
export const batchRun = defineRun<BatchOptions>({
  defaults: { maxSide: 1920, format: "image/webp", quality: 0.8, suffix: "" },
  async run(files, { maxSide, format, quality, suffix }, ctx) {
    const out: File[] = [];
    for (const [i, file] of files.entries()) {
      ctx?.signal?.throwIfAborted();
      const bitmap = await decodeImage(file);
      try {
        const size =
          maxSide > 0
            ? fitSize(bitmap.width, bitmap.height, maxSide, maxSide)
            : { width: bitmap.width, height: bitmap.height };
        out.push(
          await encodeImage(
            bitmap,
            size.width,
            size.height,
            resolveFormat(format, file.type),
            quality,
            file.name,
            suffix,
          ),
        );
      } finally {
        bitmap.close();
      }
      ctx?.onProgress?.((i + 1) / files.length);
    }
    return out;
  },
});
