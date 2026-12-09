import { defineRun } from "@/core/define";
import { eachImage, save, surface } from "../_lib/compose";

export default defineRun<{ border: number; color: string }>({
  defaults: { border: 0, color: "#ffffff" },
  run: (files, { border, color }, ctx) =>
    eachImage(files, ctx, async (bitmap, file) => {
      const size = Math.min(bitmap.width, bitmap.height);
      const { canvas, g } = surface(size, size);
      const bw = (size * border) / 100;
      g.save();
      g.beginPath();
      g.arc(size / 2, size / 2, size / 2 - bw, 0, Math.PI * 2);
      g.clip();
      g.drawImage(bitmap, (bitmap.width - size) / 2, (bitmap.height - size) / 2, size, size, 0, 0, size, size);
      g.restore();
      if (bw > 0) {
        g.beginPath();
        g.arc(size / 2, size / 2, size / 2 - bw / 2, 0, Math.PI * 2);
        g.lineWidth = bw;
        g.strokeStyle = color;
        g.stroke();
      }
      return save(canvas, "image/png", file.name, "-circle");
    }),
});
