import { defineRun } from "@/core/define";
import { encodeImage, resolveFormat, type OutputFormat } from "../_lib/canvas";
import { decodeImage } from "@/core/imaging";

export default defineRun<{ quality: number; format: OutputFormat }>({
  defaults: { quality: 0.8, format: "keep" },
  async run(files, { quality, format }, ctx) {
    const out: File[] = [];
    for (const [i, file] of files.entries()) {
      ctx?.signal?.throwIfAborted();
      const bitmap = await decodeImage(file);
      try {
        out.push(
          await encodeImage(
            bitmap,
            bitmap.width,
            bitmap.height,
            resolveFormat(format, file.type),
            quality,
            file.name,
            "-min",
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
