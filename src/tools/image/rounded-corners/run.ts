import { defineRun } from "@/core/define";
import { eachImage, roundRectPath, save, surface } from "../_lib/compose";

/** Radius is a percentage of the shorter side, so 50% turns a square into a circle. */
export default defineRun<{ radius: number }>({
  defaults: { radius: 8 },
  run: (files, { radius }, ctx) =>
    eachImage(files, ctx, async (bitmap, file) => {
      const { canvas, g } = surface(bitmap.width, bitmap.height);
      roundRectPath(g, 0, 0, bitmap.width, bitmap.height, (Math.min(bitmap.width, bitmap.height) * radius) / 100);
      g.clip();
      g.drawImage(bitmap, 0, 0);
      return save(canvas, "image/png", file.name, "-rounded");
    }),
});
