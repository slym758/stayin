import { defineRun } from "@/core/define";
import {
  encodeImage,
  fitSize,
  resolveFormat,
  type OutputFormat,
} from "../_lib/canvas";
import { decodeImage } from "@/core/imaging";

export default defineRun<{
  width: number;
  height: number;
  format: OutputFormat;
  quality: number;
}>({
  defaults: { width: 1080, height: 1080, format: "keep", quality: 0.92 },
  async run(files, { width, height, format, quality }, ctx) {
    const out: File[] = [];
    for (const [i, file] of files.entries()) {
      ctx?.signal?.throwIfAborted();
      const bitmap = await decodeImage(file);
      try {
        const size = fitSize(bitmap.width, bitmap.height, width, height);
        out.push(
          await encodeImage(
            bitmap,
            size.width,
            size.height,
            resolveFormat(format, file.type),
            quality,
            file.name,
            `-${size.width}x${size.height}`,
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
