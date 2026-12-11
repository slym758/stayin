import { defineRun } from "@/core/define";
import { encodeImage } from "../_lib/canvas";
import { decodeImage } from "@/core/imaging";

export type Target = "image/png" | "image/jpeg" | "image/webp";

export default defineRun<{ to: Target; quality: number }>({
  defaults: { to: "image/png", quality: 0.92 },
  async run(files, { to, quality }, ctx) {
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
