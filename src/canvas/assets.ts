/**
 * Decoded images for image nodes, kept outside the document so documents stay
 * small, serialisable and cheap to snapshot for undo.
 */

import { newId } from "./scene";

export interface Asset {
  id: string;
  file: Blob;
  bitmap: ImageBitmap | HTMLImageElement;
  width: number;
  height: number;
}

export class AssetStore {
  private map = new Map<string, Asset>();
  private listeners = new Set<() => void>();

  get(id: string) {
    return this.map.get(id);
  }

  /** Decodes a file (EXIF orientation applied) and stores it. */
  async add(file: Blob, id = newId("a")): Promise<Asset> {
    const bitmap = await decode(file);
    const asset = {
      id,
      file,
      bitmap,
      width: bitmap.width,
      height: bitmap.height,
    };
    this.map.set(id, asset);
    this.listeners.forEach((l) => l());
    return asset;
  }

  subscribe(fn: () => void) {
    this.listeners.add(fn);
    return () => this.listeners.delete(fn);
  }

  dispose() {
    for (const a of this.map.values())
      if ("close" in a.bitmap) a.bitmap.close();
    this.map.clear();
  }
}

async function decode(file: Blob): Promise<ImageBitmap | HTMLImageElement> {
  // SVG has no intrinsic bitmap for createImageBitmap in every browser; load it as an <img>.
  if (
    file.type !== "image/svg+xml" &&
    typeof createImageBitmap === "function"
  ) {
    try {
      return await createImageBitmap(file, { imageOrientation: "from-image" });
    } catch {
      /* fall through to <img> */
    }
  }
  const url = URL.createObjectURL(file);
  try {
    const img = new Image();
    img.decoding = "async";
    img.src = url;
    await img.decode();
    return img;
  } finally {
    // Keep the URL alive briefly: some browsers draw lazily after decode.
    setTimeout(() => URL.revokeObjectURL(url), 60_000);
  }
}
