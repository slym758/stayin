import { defineRun } from "@/core/define";
import { decodeAll, pickType, save, surface } from "../_lib/compose";
import { stripLayout, type Align, type Direction } from "../_lib/geometry";

export default defineRun<{ direction: Direction; gap: number; background: string; match: boolean; align: Align }>({
  defaults: { direction: "vertical", gap: 0, background: "#ffffff", match: true, align: "center" },
  async run(files, { direction, gap, background, match, align }, ctx) {
    const bitmaps = await decodeAll(files);
    try {
      const { canvas: size, places } = stripLayout(bitmaps.map((b) => ({ width: b.width, height: b.height })), direction, gap, align, match);
      const { canvas, g } = surface(size.width, size.height);
      const transparent = background === "transparent";
      if (!transparent) {
        g.fillStyle = background;
        g.fillRect(0, 0, size.width, size.height);
      }
      places.forEach((p, i) => g.drawImage(bitmaps[i], p.x, p.y, p.w, p.h));
      ctx?.onProgress?.(1);
      return [await save(canvas, pickType(files, transparent), files[0].name, direction === "vertical" ? "-stacked" : "-side-by-side", 0.95)];
    } finally {
      bitmaps.forEach((b) => b.close());
    }
  },
});
