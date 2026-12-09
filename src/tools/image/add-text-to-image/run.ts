import { defineRun } from "@/core/define";
import { resolveFormat } from "../_lib/canvas";
import { eachImage, save, surface } from "../_lib/compose";
import { anchorBox, drawBlock, layout, type Anchor9, type FontKey, type TextEffect } from "../_lib/text";

export interface AddTextOptions {
  text: string;
  anchor: Anchor9;
  /** Font size as a percentage of the image width. */
  size: number;
  font: FontKey;
  color: string;
  bold: boolean;
  effect: TextEffect;
  accent: string;
}

export default defineRun<AddTextOptions>({
  defaults: { text: "Merhaba", anchor: "bc", size: 6, font: "sans", color: "#ffffff", bold: true, effect: "shadow", accent: "#000000" },
  run: (files, o, ctx) =>
    eachImage(files, ctx, async (bitmap, file) => {
      const { canvas, g } = surface(bitmap.width, bitmap.height);
      g.drawImage(bitmap, 0, 0);
      const margin = Math.min(bitmap.width, bitmap.height) * 0.05;
      const pos = anchorBox(o.anchor, bitmap.width, bitmap.height, 0, 0, margin);
      const style = { font: o.font, size: (bitmap.width * o.size) / 100, color: o.color, bold: o.bold, effect: o.effect, accent: o.accent, align: pos.align };
      const block = layout(g, o.text, style, bitmap.width - margin * 2);
      const at = anchorBox(o.anchor, bitmap.width, bitmap.height, block.width, block.height, margin);
      if (o.text.trim()) drawBlock(g, block, at.x, at.y, style);
      return save(canvas, resolveFormat("keep", file.type), file.name, "-text", 0.95);
    }),
});
