import { defineRun } from "@/core/define";
import { readPixels, writePixels } from "../_lib/bitmap";
import { extractInk, opaqueBounds } from "../_lib/keying";
import { hexToRgb } from "../_lib/pixels";
import { crop } from "../remove-background-color/run";

export default defineRun<{ threshold: number; ink: string; trim: boolean }>({
  defaults: { threshold: 150, ink: "#1a2a6c", trim: true },
  async run(files, { threshold, ink, trim }, ctx) {
    const out: File[] = [];
    for (const [i, file] of files.entries()) {
      let img = await readPixels(file);
      extractInk(img, threshold, hexToRgb(ink), 40);
      const box = trim ? opaqueBounds(img, 20, Math.round(Math.max(img.width, img.height) * 0.02)) : null;
      if (box) img = crop(img, box);
      out.push(await writePixels(img, "image/png", file.name, "-signature"));
      ctx?.onProgress?.((i + 1) / files.length);
    }
    return out;
  },
});
