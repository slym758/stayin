import { defineRun } from "@/core/define";
import { eachImage, squareIcon, surface } from "../_lib/compose";
import { faviconPack } from "../_lib/favicon";

export default defineRun<{ background: string; transparent: boolean; padding: number; radius: number; name: string }>({
  defaults: { background: "#ffffff", transparent: true, padding: 0, radius: 0, name: "My site" },
  run: (files, { background, transparent, padding, radius, name }, ctx) =>
    eachImage(files.slice(0, 1), ctx, async (bitmap) => {
      const size = 512;
      const inner = Math.round(size * (1 - (2 * padding) / 100));
      const { canvas, g } = surface(size, size);
      const art = squareIcon(bitmap, inner, "contain", null);
      const tile = squareIcon(art, size, "contain", transparent ? null : background, radius / 100);
      g.drawImage(tile, 0, 0);
      return faviconPack(canvas, background, name || "My site");
    }),
});
