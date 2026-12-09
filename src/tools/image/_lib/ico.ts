/**
 * Build a .ico file whose entries are PNG images (supported by every browser and by
 * Windows since Vista). Sizes above 255 are written as 0, which the format defines as 256.
 */
export function encodeIco(images: { size: number; png: Uint8Array }[]): Uint8Array {
  const header = 6;
  const entry = 16;
  let offset = header + entry * images.length;
  const total = offset + images.reduce((n, i) => n + i.png.length, 0);
  const out = new Uint8Array(total);
  const v = new DataView(out.buffer);
  v.setUint16(0, 0, true); // reserved
  v.setUint16(2, 1, true); // 1 = icon
  v.setUint16(4, images.length, true);
  images.forEach((img, i) => {
    const at = header + i * entry;
    out[at] = img.size >= 256 ? 0 : img.size;
    out[at + 1] = img.size >= 256 ? 0 : img.size;
    out[at + 2] = 0; // palette size
    out[at + 3] = 0;
    v.setUint16(at + 4, 1, true); // colour planes
    v.setUint16(at + 6, 32, true); // bits per pixel
    v.setUint32(at + 8, img.png.length, true);
    v.setUint32(at + 12, offset, true);
    out.set(img.png, offset);
    offset += img.png.length;
  });
  return out;
}
