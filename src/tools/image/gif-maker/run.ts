import { defineRun } from "@/core/define";
import { decodeAll, surface } from "../_lib/compose";
import { encodeGif, type Frame } from "../_lib/gif";

export interface GifOptions {
  /** Longest side of the GIF in pixels. */
  size: number;
  delay: number;
  loop: "forever" | "once";
  fit: "contain" | "cover";
  background: string;
  colors: number;
  bounce: boolean;
}

/** Each image becomes a frame on a canvas the shape of the first image. */
export default defineRun<GifOptions>({
  defaults: { size: 480, delay: 500, loop: "forever", fit: "contain", background: "#ffffff", colors: 256, bounce: false },
  async run(files, o, ctx) {
    const bitmaps = await decodeAll(files);
    try {
      const first = bitmaps[0];
      const s = Math.min(1, o.size / Math.max(first.width, first.height));
      const W = Math.max(1, Math.round(first.width * s));
      const H = Math.max(1, Math.round(first.height * s));
      const frames: Frame[] = [];
      for (const [i, b] of bitmaps.entries()) {
        const { g } = surface(W, H);
        if (o.background !== "transparent") {
          g.fillStyle = o.background;
          g.fillRect(0, 0, W, H);
        }
        const k = o.fit === "cover" ? Math.max(W / b.width, H / b.height) : Math.min(W / b.width, H / b.height);
        g.drawImage(b, (W - b.width * k) / 2, (H - b.height * k) / 2, b.width * k, b.height * k);
        frames.push({ rgba: g.getImageData(0, 0, W, H).data, delay: o.delay });
        ctx?.onProgress?.(((i + 1) / bitmaps.length) * 0.6);
      }
      const seq = o.bounce && frames.length > 2 ? [...frames, ...frames.slice(1, -1).reverse()] : frames;
      const bytes = encodeGif(seq, W, H, { colors: o.colors, loop: o.loop === "forever" ? 0 : -1 });
      ctx?.onProgress?.(1);
      return [new File([bytes as BlobPart], "animation.gif", { type: "image/gif" })];
    } finally {
      bitmaps.forEach((b) => b.close());
    }
  },
});
