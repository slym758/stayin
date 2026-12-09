import { defineRun } from "@/core/define";
import { resolveFormat } from "../_lib/canvas";
import { eachImage, save, surface } from "../_lib/compose";
import { anchorBox, drawBlock, layout, type Anchor9, type FontKey } from "../_lib/text";

export type WatermarkPlace = Anchor9 | "tile";

export default defineRun<{ text: string; place: WatermarkPlace; size: number; opacity: number; color: string; font: FontKey; angle: number }>({
  defaults: { text: "© Stayin", place: "br", size: 4, opacity: 0.6, color: "#ffffff", font: "sans", angle: -30 },
  run: (files, o, ctx) =>
    eachImage(files, ctx, async (bitmap, file) => {
      const W = bitmap.width;
      const H = bitmap.height;
      const { canvas, g } = surface(W, H);
      g.drawImage(bitmap, 0, 0);
      const style = { font: o.font, size: (Math.min(W, H) * o.size) / 100, color: o.color, bold: true, effect: "shadow" as const, accent: "rgba(0,0,0,.45)", align: "center" as const };
      const text = o.text.trim();
      if (text) {
        g.globalAlpha = o.opacity;
        if (o.place === "tile") {
          const block = layout(g, text, style, Infinity);
          const stepX = block.width + style.size * 3;
          const stepY = block.height + style.size * 3;
          const diag = Math.hypot(W, H);
          g.translate(W / 2, H / 2);
          g.rotate((o.angle * Math.PI) / 180);
          for (let y = -diag / 2, row = 0; y < diag / 2; y += stepY, row++) {
            for (let x = -diag / 2 + (row % 2) * (stepX / 2); x < diag / 2; x += stepX) drawBlock(g, block, x, y, style);
          }
        } else {
          const margin = Math.min(W, H) * 0.03;
          const pos = anchorBox(o.place, W, H, 0, 0, margin);
          const s = { ...style, align: pos.align };
          const block = layout(g, text, s, W - margin * 2);
          const at = anchorBox(o.place, W, H, block.width, block.height, margin);
          drawBlock(g, block, at.x, at.y, s);
        }
      }
      return save(canvas, resolveFormat("keep", file.type), file.name, "-watermarked", 0.92);
    }),
});
