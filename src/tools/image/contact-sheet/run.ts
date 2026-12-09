import { defineRun } from "@/core/define";
import { decodeAll, save, surface } from "../_lib/compose";
import { gridLayout } from "../_lib/geometry";

export default defineRun<{ cols: number; cell: number; gap: number; background: string; captions: boolean }>({
  defaults: { cols: 4, cell: 360, gap: 16, background: "#ffffff", captions: true },
  async run(files, { cols, cell, gap, background, captions }, ctx) {
    const bitmaps = await decodeAll(files);
    try {
      const font = Math.max(11, Math.round(cell / 22));
      const captionH = captions ? Math.round(font * 2) : 0;
      const n = Math.min(cols, bitmaps.length);
      const { canvas: size, places } = gridLayout(bitmaps.map((b) => ({ width: b.width, height: b.height })), n, cell, gap, captionH);
      const { canvas, g } = surface(size.width, size.height);
      g.fillStyle = background;
      g.fillRect(0, 0, size.width, size.height);
      const dark = parseInt(background.slice(1, 3), 16) + parseInt(background.slice(3, 5), 16) + parseInt(background.slice(5, 7), 16) < 384;
      g.font = `${font}px ui-sans-serif, system-ui, sans-serif`;
      g.textAlign = "center";
      g.textBaseline = "middle";
      places.forEach((p, i) => {
        g.drawImage(bitmaps[i], p.x, p.y, p.w, p.h);
        if (!captions) return;
        const col = i % n;
        const row = Math.floor(i / n);
        const cx = gap + col * (cell + gap) + cell / 2;
        const cy = gap + row * (cell + captionH + gap) + cell + captionH / 2;
        let label = files[i].name;
        while (label.length > 4 && g.measureText(label).width > cell) label = label.slice(0, -2);
        if (label !== files[i].name) label = label.slice(0, -1) + "…";
        g.fillStyle = dark ? "#e8e2d6" : "#4a463d";
        g.fillText(label, cx, cy);
      });
      ctx?.onProgress?.(1);
      return [await save(canvas, "image/jpeg", "contact-sheet.jpg", "", 0.9)];
    } finally {
      bitmaps.forEach((b) => b.close());
    }
  },
});
