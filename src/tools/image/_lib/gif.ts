import { decompressFrames, parseGIF } from "gifuct-js";
import { applyPalette, GIFEncoder, quantize } from "gifenc";

export interface Frame {
  rgba: Uint8ClampedArray;
  /** Milliseconds. */
  delay: number;
}

/** Decode every frame of an animated GIF into full-size RGBA, honouring disposal methods. */
export function decodeGif(buffer: ArrayBuffer): { width: number; height: number; frames: Frame[] } {
  const gif = parseGIF(buffer);
  const width = gif.lsd.width;
  const height = gif.lsd.height;
  const parts = decompressFrames(gif, true);
  const canvas = new Uint8ClampedArray(width * height * 4);
  const frames: Frame[] = [];
  for (const p of parts) {
    const before = p.disposalType === 3 ? canvas.slice() : null;
    const { left, top, width: pw, height: ph } = p.dims;
    for (let y = 0; y < ph; y++) {
      for (let x = 0; x < pw; x++) {
        const s = (y * pw + x) * 4;
        if (p.patch[s + 3] === 0) continue; // transparent pixels keep what's below
        const cx = left + x;
        const cy = top + y;
        if (cx >= width || cy >= height) continue;
        canvas.set(p.patch.subarray(s, s + 4), (cy * width + cx) * 4);
      }
    }
    frames.push({ rgba: canvas.slice(), delay: (p.delay || 100) });
    if (p.disposalType === 2) {
      for (let y = 0; y < ph; y++) canvas.fill(0, ((top + y) * width + left) * 4, ((top + y) * width + left + pw) * 4);
    } else if (before) canvas.set(before);
  }
  return { width, height, frames };
}

/** Encode RGBA frames into an animated GIF. `loop` 0 = forever, n = play n+1 times, -1 = once. */
export function encodeGif(frames: Frame[], width: number, height: number, opts: { colors: number; loop: number }): Uint8Array {
  const enc = GIFEncoder();
  frames.forEach((f, i) => {
    const hasAlpha = f.rgba.some((_, j) => j % 4 === 3 && f.rgba[j] < 128);
    const palette = quantize(f.rgba, opts.colors, hasAlpha ? { format: "rgba4444", oneBitAlpha: true } : undefined);
    const index = applyPalette(f.rgba, palette, hasAlpha ? "rgba4444" : undefined);
    const transparentIndex = hasAlpha ? palette.findIndex((c) => c[3] === 0) : -1;
    enc.writeFrame(index, width, height, {
      palette,
      delay: f.delay,
      ...(i === 0 ? { repeat: opts.loop } : {}),
      ...(transparentIndex >= 0 ? { transparent: true, transparentIndex, dispose: 2 } : {}),
    });
  });
  enc.finish();
  return enc.bytes();
}
