import { defineRun } from "@/core/define";
import { resolveFormat } from "../_lib/canvas";
import { eachImage, save, surface } from "../_lib/compose";
import { fractionToPixels } from "../_lib/geometry";

/** The crop is stored as fractions, so the same box applies to images of any size. */
export default defineRun<{ x: number; y: number; w: number; h: number }>({
  defaults: { x: 0.05, y: 0.05, w: 0.9, h: 0.9 },
  run: (files, crop, ctx) =>
    eachImage(files, ctx, async (bitmap, file) => {
      const r = fractionToPixels(crop, bitmap.width, bitmap.height);
      const { canvas, g } = surface(r.w, r.h);
      g.drawImage(bitmap, r.x, r.y, r.w, r.h, 0, 0, r.w, r.h);
      return save(canvas, resolveFormat("keep", file.type), file.name, "-cropped", 0.95);
    }),
});
