import { defineRun } from "@/core/define";
import { encodeImage, resolveFormat } from "../_lib/canvas";

export default defineRun<{ quality: number }>({
  defaults: { quality: 0.95 },
  async run(files, { quality }, ctx) {
    const out: File[] = [];
    for (const [i, file] of files.entries()) {
      // EXIF orientation is applied while decoding, so the clean copy keeps the right way up.
      const bitmap = await createImageBitmap(file, { imageOrientation: "from-image" });
      try {
        out.push(await encodeImage(bitmap, bitmap.width, bitmap.height, resolveFormat("keep", file.type), quality, file.name, "-clean"));
      } finally {
        bitmap.close();
      }
      ctx?.onProgress?.((i + 1) / files.length);
    }
    return out;
  },
});
