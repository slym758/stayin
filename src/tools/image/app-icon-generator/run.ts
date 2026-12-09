import { defineRun } from "@/core/define";
import { eachImage, squareIcon, stepDown, surface } from "../_lib/compose";

export type Platform = "both" | "ios" | "android";

const IOS: [number, string][] = [[1024, "app-store"], [180, "iphone@3x"], [120, "iphone@2x"], [167, "ipad-pro"], [152, "ipad@2x"], [87, "settings@3x"], [80, "spotlight@2x"], [60, "notification@3x"], [58, "settings@2x"], [40, "notification@2x"]];
const ANDROID: [number, string][] = [[512, "play-store"], [192, "xxxhdpi"], [144, "xxhdpi"], [96, "xhdpi"], [72, "hdpi"], [48, "mdpi"]];

/** iOS icons must be opaque and square (the system rounds them); Android legacy icons get the chosen radius. */
export default defineRun<{ platform: Platform; background: string; padding: number; radius: number }>({
  defaults: { platform: "both", background: "#ffffff", padding: 10, radius: 22 },
  run: (files, { platform, background, padding, radius }, ctx) =>
    eachImage(files.slice(0, 1), ctx, async (bitmap) => {
      const inner = Math.round(1024 * (1 - (2 * padding) / 100));
      const art = squareIcon(bitmap, inner, "contain", null);
      const square = squareIcon(art, 1024, "contain", background);
      const round = squareIcon(art, 1024, "contain", background, radius / 100);
      const out: File[] = [];
      const emit = async (src: OffscreenCanvas, list: [number, string][], prefix: string) => {
        for (const [size, label] of list) {
          const c = size === 1024 ? src : stepDown(src, size);
          const { canvas, g } = surface(size, size);
          g.drawImage(c, 0, 0);
          out.push(new File([await canvas.convertToBlob({ type: "image/png" })], `${prefix}-${label}-${size}.png`, { type: "image/png" }));
        }
      };
      if (platform !== "android") await emit(square, IOS, "ios");
      if (platform !== "ios") await emit(round, ANDROID, "android");
      return out;
    }),
});
