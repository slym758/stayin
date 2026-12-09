import { defineRun } from "@/core/define";
import { resolveFormat } from "../_lib/canvas";
import { eachImage, save, surface } from "../_lib/compose";
import { gridTiles } from "../_lib/geometry";

/** Tiles come out row by row, named -r1c1, -r1c2… so they sort in posting order. */
export default defineRun<{ rows: number; cols: number }>({
  defaults: { rows: 3, cols: 3 },
  run: (files, { rows, cols }, ctx) =>
    eachImage(files, ctx, async (bitmap, file) => {
      const type = resolveFormat("keep", file.type);
      const tiles = gridTiles(bitmap.width, bitmap.height, rows, cols);
      return Promise.all(
        tiles.map((t, i) => {
          const { canvas, g } = surface(t.w, t.h);
          g.drawImage(bitmap, t.x, t.y, t.w, t.h, 0, 0, t.w, t.h);
          return save(canvas, type, file.name, `-r${Math.floor(i / cols) + 1}c${(i % cols) + 1}`, 0.95);
        }),
      );
    }),
});
