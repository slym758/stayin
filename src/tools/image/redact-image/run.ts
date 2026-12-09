import { defineRun } from "@/core/define";
import { resolveFormat } from "../_lib/canvas";
import { eachImage, save, surface } from "../_lib/compose";
import { fractionToPixels, type Rect } from "../_lib/geometry";
import { blur } from "../_lib/pixels";

export type RedactMode = "black" | "pixelate" | "blur";

/**
 * Covers areas for good. Black boxes are the only mode that cannot be undone by
 * enhancement tricks; pixelate uses big blocks and blur a wide radius to stay safe.
 */
export default defineRun<{ regions: Rect[]; mode: RedactMode; color: string; strength: number }>({
  defaults: { regions: [], mode: "black", color: "#000000", strength: 5 },
  run: (files, { regions, mode, color, strength }, ctx) =>
    eachImage(files, ctx, async (bitmap, file) => {
      const W = bitmap.width;
      const H = bitmap.height;
      const { canvas, g } = surface(W, H);
      g.drawImage(bitmap, 0, 0);
      for (const f of regions) {
        const r = fractionToPixels(f, W, H);
        if (mode === "black") {
          g.fillStyle = color;
          g.fillRect(r.x, r.y, r.w, r.h);
          continue;
        }
        const s = Math.max(W, H) * (strength / 100) * 0.5;
        if (mode === "pixelate") {
          const block = Math.max(4, s);
          const tw = Math.max(1, Math.round(r.w / block));
          const th = Math.max(1, Math.round(r.h / block));
          const small = surface(tw, th);
          small.g.drawImage(canvas, r.x, r.y, r.w, r.h, 0, 0, tw, th);
          g.imageSmoothingEnabled = false;
          g.drawImage(small.canvas, 0, 0, tw, th, r.x, r.y, r.w, r.h);
          g.imageSmoothingEnabled = true;
        } else {
          const data = g.getImageData(r.x, r.y, r.w, r.h);
          const out = blur({ data: data.data, width: r.w, height: r.h }, Math.max(3, s * 0.6));
          g.putImageData(new ImageData(out.data as ImageDataArray, r.w, r.h), r.x, r.y);
        }
      }
      return save(canvas, resolveFormat("keep", file.type), file.name, "-redacted", 0.95);
    }),
});
