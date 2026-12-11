/** Share of pixels darker than `light` (0–255 luminance) in RGBA data. */
export function inkRatio(data: Uint8ClampedArray, light = 235): number {
  let ink = 0;
  const n = data.length / 4;
  for (let i = 0; i < data.length; i += 4) {
    const a = data[i + 3] / 255;
    const lum = (0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2]) * a + 255 * (1 - a);
    if (lum < light) ink++;
  }
  return n ? ink / n : 0;
}
