import { defineRun } from "@/core/define";
import { renameFor } from "@/core/files";
import { decodeImage, encodeCanvas } from "@/core/imaging";

export const PRESETS = {
  "ig-square": { w: 1080, h: 1080, label: "Instagram 1:1" },
  "ig-portrait": { w: 1080, h: 1350, label: "Instagram 4:5" },
  story: { w: 1080, h: 1920, label: "Story / Reels / TikTok 9:16" },
  "x-post": { w: 1600, h: 900, label: "X 16:9" },
  "linkedin-post": { w: 1200, h: 627, label: "LinkedIn" },
  "youtube-thumb": { w: 1280, h: 720, label: "YouTube thumbnail" },
  "x-header": { w: 1500, h: 500, label: "X header" },
  "linkedin-cover": { w: 1584, h: 396, label: "LinkedIn cover" },
} as const;
export type Preset = keyof typeof PRESETS;

/** Where to draw a w×h image inside a W×H frame. */
export function placement(
  w: number,
  h: number,
  W: number,
  H: number,
  mode: "cover" | "contain",
) {
  const s = mode === "cover" ? Math.max(W / w, H / h) : Math.min(W / w, H / h);
  const dw = w * s;
  const dh = h * s;
  return { x: (W - dw) / 2, y: (H - dh) / 2, w: dw, h: dh };
}

export default defineRun<{
  preset: Preset;
  mode: "cover" | "contain";
  background: string;
}>({
  defaults: { preset: "ig-portrait", mode: "contain", background: "blur" },
  async run(files, { preset, mode, background }, ctx) {
    const { w: W, h: H } = PRESETS[preset];
    const out: File[] = [];
    for (const [i, file] of files.entries()) {
      const bmp = await decodeImage(file);
      try {
        const canvas = new OffscreenCanvas(W, H);
        const g = canvas.getContext("2d")!;
        g.imageSmoothingQuality = "high";
        if (mode === "contain") {
          if (background === "blur") {
            const bg = placement(bmp.width, bmp.height, W, H, "cover");
            g.filter = `blur(${Math.round(Math.max(W, H) / 40)}px) brightness(0.85)`;
            // Overscan so the blur has no light edges.
            g.drawImage(bmp, bg.x - 40, bg.y - 40, bg.w + 80, bg.h + 80);
            g.filter = "none";
          } else {
            g.fillStyle = background;
            g.fillRect(0, 0, W, H);
          }
        }
        const p = placement(bmp.width, bmp.height, W, H, mode);
        g.drawImage(bmp, p.x, p.y, p.w, p.h);
        const type =
          file.type === "image/png" && mode === "cover"
            ? "image/png"
            : "image/jpeg";
        const blob = await encodeCanvas(canvas, type, 0.92);
        out.push(
          new File([blob], renameFor(file.name, type, `-${W}x${H}`), { type }),
        );
      } finally {
        bmp.close();
      }
      ctx?.onProgress?.((i + 1) / files.length);
    }
    return out;
  },
});
