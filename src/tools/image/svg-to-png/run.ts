import { defineRun } from "@/core/define";
import { renameFor } from "@/core/files";
import { svgSize, withSize } from "../_lib/svg";

/** Runs on the main thread: only an <img> element can rasterise SVG with its fonts and styles. */
export default defineRun<{ width: number; background: "transparent" | "white" }>({
  defaults: { width: 1024, background: "transparent" },
  async run(files, { width, background }, ctx) {
    const out: File[] = [];
    for (const [i, file] of files.entries()) {
      const text = await file.text();
      const size = svgSize(text);
      const w = Math.max(1, Math.round(width));
      const h = Math.max(1, Math.round((w * size.height) / size.width));
      const url = URL.createObjectURL(new Blob([withSize(text, w, h)], { type: "image/svg+xml" }));
      try {
        const img = new Image();
        img.src = url;
        await img.decode();
        const canvas = document.createElement("canvas");
        canvas.width = w;
        canvas.height = h;
        const g = canvas.getContext("2d")!;
        if (background === "white") {
          g.fillStyle = "#fff";
          g.fillRect(0, 0, w, h);
        }
        g.drawImage(img, 0, 0, w, h);
        const blob = await new Promise<Blob>((res, rej) => canvas.toBlob((b) => (b ? res(b) : rej(new Error("encode"))), "image/png"));
        out.push(new File([blob], renameFor(file.name, "image/png", `-${w}`), { type: "image/png" }));
      } finally {
        URL.revokeObjectURL(url);
      }
      ctx?.onProgress?.((i + 1) / files.length);
    }
    return out;
  },
});
