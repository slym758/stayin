import { defineRun } from "@/core/define";
import { resolveFormat } from "../_lib/canvas";
import { eachImage, save, surface } from "../_lib/compose";
import { drawBlock, layout, type FontKey } from "../_lib/text";

/** A band of colour added above or below the image (the image itself is not covered). */
export default defineRun<{ text: string; place: "top" | "bottom"; size: number; font: FontKey; color: string; band: string; align: CanvasTextAlign }>({
  defaults: { text: "", place: "bottom", size: 4, font: "sans", color: "#1a1915", band: "#ffffff", align: "center" },
  run: (files, o, ctx) =>
    eachImage(files, ctx, async (bitmap, file) => {
      const W = bitmap.width;
      const style = { font: o.font, size: (W * o.size) / 100, color: o.color, bold: false, effect: "none" as const, accent: "#000", align: o.align, lineHeight: 1.3 };
      const pad = style.size * 0.9;
      const probe = surface(1, 1).g;
      const block = layout(probe, o.text.trim() || " ", style, W - pad * 2);
      const bandH = Math.round(block.height + pad * 2);
      const { canvas, g } = surface(W, bitmap.height + bandH);
      g.fillStyle = o.band;
      g.fillRect(0, 0, W, canvas.height);
      const imgY = o.place === "top" ? bandH : 0;
      g.drawImage(bitmap, 0, imgY);
      const by = o.place === "top" ? pad : bitmap.height + pad;
      const bx = o.align === "left" ? pad : o.align === "right" ? W - pad - block.width : (W - block.width) / 2;
      drawBlock(g, block, bx, by, style);
      return save(canvas, resolveFormat("keep", file.type), file.name, "-caption", 0.95);
    }),
});
