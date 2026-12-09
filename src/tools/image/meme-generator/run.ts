import { defineRun } from "@/core/define";
import { resolveFormat } from "../_lib/canvas";
import { eachImage, save, surface } from "../_lib/compose";
import { drawBlock, layout, type FontKey } from "../_lib/text";

/** Classic meme lettering: white, black outline, upper case, top and bottom. */
export default defineRun<{ top: string; bottom: string; size: number; upper: boolean; font: FontKey }>({
  defaults: { top: "", bottom: "", size: 9, upper: true, font: "impact" },
  run: (files, o, ctx) =>
    eachImage(files, ctx, async (bitmap, file) => {
      const W = bitmap.width;
      const H = bitmap.height;
      const { canvas, g } = surface(W, H);
      g.drawImage(bitmap, 0, 0);
      const style = { font: o.font, size: (W * o.size) / 100, color: "#ffffff", bold: true, effect: "outline" as const, accent: "#000000", align: "center" as const, lineHeight: 1.1 };
      const margin = Math.min(W, H) * 0.03;
      const fix = (t: string) => (o.upper ? t.toLocaleUpperCase() : t).trim();
      if (fix(o.top)) {
        const b = layout(g, fix(o.top), style, W - margin * 2);
        drawBlock(g, b, (W - b.width) / 2, margin, style);
      }
      if (fix(o.bottom)) {
        const b = layout(g, fix(o.bottom), style, W - margin * 2);
        drawBlock(g, b, (W - b.width) / 2, H - margin - b.height, style);
      }
      return save(canvas, resolveFormat("keep", file.type), file.name, "-meme", 0.92);
    }),
});
