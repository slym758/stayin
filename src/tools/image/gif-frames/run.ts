import { defineRun } from "@/core/define";
import { renameFor } from "@/core/files";
import { surface } from "../_lib/compose";
import { decodeGif } from "../_lib/gif";

export default defineRun<{ every: number; format: "image/png" | "image/jpeg" | "image/webp" }>({
  defaults: { every: 1, format: "image/png" },
  async run(files, { every, format }, ctx) {
    const out: File[] = [];
    for (const [fi, file] of files.entries()) {
      const gif = decodeGif(await file.arrayBuffer());
      const pad = String(gif.frames.length).length;
      for (let i = 0; i < gif.frames.length; i += Math.max(1, every)) {
        ctx?.signal?.throwIfAborted();
        const { canvas, g } = surface(gif.width, gif.height);
        if (format === "image/jpeg") {
          g.fillStyle = "#fff";
          g.fillRect(0, 0, gif.width, gif.height);
          const tmp = surface(gif.width, gif.height);
          tmp.g.putImageData(new ImageData(new Uint8ClampedArray(gif.frames[i].rgba), gif.width, gif.height), 0, 0);
          g.drawImage(tmp.canvas, 0, 0);
        } else g.putImageData(new ImageData(new Uint8ClampedArray(gif.frames[i].rgba), gif.width, gif.height), 0, 0);
        const blob = await canvas.convertToBlob({ type: format, quality: 0.92 });
        out.push(new File([blob], renameFor(file.name, blob.type, `-frame-${String(i + 1).padStart(pad, "0")}`), { type: blob.type }));
      }
      ctx?.onProgress?.((fi + 1) / files.length);
    }
    return out;
  },
});
