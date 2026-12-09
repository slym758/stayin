import { defineRun } from "@/core/define";
import { resolveFormat } from "../_lib/canvas";
import { eachImage, roundRectPath, save, surface } from "../_lib/compose";

export type FrameStyle = "even" | "polaroid" | "shadow";

/** Width is a percentage of the shorter side so a batch of mixed sizes looks the same. */
export default defineRun<{ width: number; color: string; style: FrameStyle; radius: number }>({
  defaults: { width: 4, color: "#ffffff", style: "even", radius: 0 },
  run: (files, { width, color, style, radius }, ctx) =>
    eachImage(files, ctx, async (bitmap, file) => {
      const b = Math.round((Math.min(bitmap.width, bitmap.height) * width) / 100);
      const bottom = style === "polaroid" ? b * 4 : b;
      const W = bitmap.width + b * 2;
      const H = bitmap.height + b + bottom;
      const { canvas, g } = surface(W, H);
      g.fillStyle = color;
      g.fillRect(0, 0, W, H);
      const r = (Math.min(bitmap.width, bitmap.height) * radius) / 100;
      if (style === "shadow") {
        g.save();
        g.shadowColor = "rgba(0,0,0,.35)";
        g.shadowBlur = b * 0.8;
        g.shadowOffsetY = b * 0.25;
        roundRectPath(g, b, b, bitmap.width, bitmap.height, r);
        g.fill();
        g.restore();
      }
      g.save();
      roundRectPath(g, b, b, bitmap.width, bitmap.height, r);
      g.clip();
      g.drawImage(bitmap, b, b);
      g.restore();
      return save(canvas, resolveFormat("keep", file.type), file.name, "-framed", 0.95);
    }),
});
