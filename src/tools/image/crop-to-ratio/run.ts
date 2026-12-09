import { defineRun } from "@/core/define";
import { resolveFormat } from "../_lib/canvas";
import { eachImage, save, surface } from "../_lib/compose";
import { parseRatio, ratioCrop, type Anchor } from "../_lib/geometry";

export default defineRun<{ ratio: string; anchor: Anchor }>({
  defaults: { ratio: "1:1", anchor: "center" },
  run: (files, { ratio, anchor }, ctx) =>
    eachImage(files, ctx, async (bitmap, file) => {
      const r = ratioCrop(bitmap.width, bitmap.height, parseRatio(ratio) ?? 1, anchor);
      const { canvas, g } = surface(r.w, r.h);
      g.drawImage(bitmap, r.x, r.y, r.w, r.h, 0, 0, r.w, r.h);
      return save(canvas, resolveFormat("keep", file.type), file.name, `-${ratio.replace(":", "x")}`, 0.95);
    }),
});
