import { defineRun } from "@/core/define";
import { decodeAll, save, slugName, surface } from "../_lib/compose";

/** Packs images into equal cells (the largest image's size) and writes matching CSS. */
export default defineRun<{ cols: number; padding: number; prefix: string }>({
  defaults: { cols: 8, padding: 0, prefix: "icon" },
  async run(files, { cols, padding, prefix }, ctx) {
    const bitmaps = await decodeAll(files);
    try {
      const cw = Math.max(...bitmaps.map((b) => b.width));
      const ch = Math.max(...bitmaps.map((b) => b.height));
      const n = Math.max(1, Math.min(cols, bitmaps.length));
      const rows = Math.ceil(bitmaps.length / n);
      const { canvas, g } = surface(n * (cw + padding) - padding, rows * (ch + padding) - padding);
      const pre = slugName(prefix || "icon");
      const used = new Set<string>();
      const rules = bitmaps.map((b, i) => {
        const x = (i % n) * (cw + padding);
        const y = Math.floor(i / n) * (ch + padding);
        g.drawImage(b, x, y);
        let name = slugName(files[i].name);
        for (let k = 2; used.has(name); k++) name = `${slugName(files[i].name)}-${k}`;
        used.add(name);
        return `.${pre}-${name} { width: ${b.width}px; height: ${b.height}px; background-position: ${x ? -x + "px" : "0"} ${y ? -y + "px" : "0"}; }`;
      });
      const css = [`.${pre} { display: inline-block; background-image: url("sprite.png"); background-repeat: no-repeat; }`, ...rules].join("\n");
      const html = bitmaps.map((_, i) => `<span class="${pre} ${rules[i].slice(1, rules[i].indexOf(" "))}"></span>`).join("\n");
      ctx?.onProgress?.(1);
      return [
        await save(canvas, "image/png", "sprite.png"),
        new File([css + "\n"], "sprite.css", { type: "text/css" }),
        new File([html + "\n"], "sprite-example.html", { type: "text/html" }),
      ];
    } finally {
      bitmaps.forEach((b) => b.close());
    }
  },
});
