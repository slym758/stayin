import { defineRun } from "@/core/define";
import { readPixels, writePixels } from "../_lib/bitmap";
import { borderColor, opaqueBounds, removeColor } from "../_lib/keying";
import { hexToRgb, type Img } from "../_lib/pixels";

export interface KeyOptions {
  /** "auto" picks the border colour of each image. */
  color: string;
  tolerance: number;
  feather: number;
  contiguous: boolean;
  trim: boolean;
}

export function crop(img: Img, r: { x: number; y: number; w: number; h: number }): Img {
  const out = new Uint8ClampedArray(r.w * r.h * 4);
  for (let y = 0; y < r.h; y++) out.set(img.data.subarray(((r.y + y) * img.width + r.x) * 4, ((r.y + y) * img.width + r.x + r.w) * 4), y * r.w * 4);
  return { data: out, width: r.w, height: r.h };
}

export default defineRun<KeyOptions>({
  defaults: { color: "auto", tolerance: 12, feather: 6, contiguous: true, trim: false },
  async run(files, o, ctx) {
    const out: File[] = [];
    for (const [i, file] of files.entries()) {
      let img = await readPixels(file);
      removeColor(img, o.color === "auto" ? borderColor(img) : hexToRgb(o.color), o.tolerance, o.feather, o.contiguous);
      const box = o.trim ? opaqueBounds(img, 8, 2) : null;
      if (box) img = crop(img, box);
      out.push(await writePixels(img, "image/png", file.name, "-no-bg"));
      ctx?.onProgress?.((i + 1) / files.length);
    }
    return out;
  },
});
