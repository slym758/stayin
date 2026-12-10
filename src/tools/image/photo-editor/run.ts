import { defineRun } from "@/core/define";
import { outputType, writePixels } from "../_lib/bitmap";
import { eachImage, surface } from "../_lib/compose";
import { EFFECTS } from "../_lib/effects";
import { fractionToPixels, type Rect } from "../_lib/geometry";
import * as px from "../_lib/pixels";

export interface EditOptions {
  crop: Rect;
  angle: 0 | 90 | 180 | 270;
  flipH: boolean;
  flipV: boolean;
  brightness: number;
  contrast: number;
  saturation: number;
  warmth: number;
  tint: number;
  fade: number;
  sharpen: number;
  vignette: number;
  look: string;
  lookAmount: number;
}

export const EDIT_DEFAULTS: EditOptions = {
  crop: { x: 0, y: 0, w: 1, h: 1 },
  angle: 0,
  flipH: false,
  flipV: false,
  brightness: 0,
  contrast: 0,
  saturation: 0,
  warmth: 0,
  tint: 0,
  fade: 0,
  sharpen: 0,
  vignette: 0,
  look: "none",
  lookAmount: 100,
};

/** Order matters: geometry first, then tone, then look, then finishing (sharpen, vignette). */
export default defineRun<EditOptions>({
  defaults: EDIT_DEFAULTS,
  run: (files, o, ctx) =>
    eachImage(files, ctx, async (bitmap, file) => {
      const r = fractionToPixels(o.crop, bitmap.width, bitmap.height);
      const turned = o.angle === 90 || o.angle === 270;
      const W = turned ? r.h : r.w;
      const H = turned ? r.w : r.h;
      const { g } = surface(W, H);
      g.translate(W / 2, H / 2);
      g.rotate((o.angle * Math.PI) / 180);
      g.scale(o.flipH ? -1 : 1, o.flipV ? -1 : 1);
      g.drawImage(bitmap, r.x, r.y, r.w, r.h, -r.w / 2, -r.h / 2, r.w, r.h);
      let img: px.Img = { data: g.getImageData(0, 0, W, H).data, width: W, height: H };
      if (o.brightness || o.contrast || o.saturation || o.warmth || o.tint || o.fade) {
        px.adjust(img, { brightness: o.brightness, contrast: o.contrast, saturation: o.saturation, warmth: o.warmth, tint: o.tint, fade: o.fade });
      }
      if (o.look !== "none") img = EFFECTS.look.apply(img, { look: o.look, amount: o.lookAmount }) ?? img;
      if (o.sharpen > 0) img = px.sharpen(img, o.sharpen / 100, 1.5);
      if (o.vignette > 0) px.vignette(img, o.vignette / 100, 0.6);
      return writePixels(img, outputType(file.type), file.name, "-edited", 0.94);
    }),
});
