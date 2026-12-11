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

type Size = { w: number; h: number };
/** Pixel sizes of files decoded anywhere on the page, so nobody decodes twice just to read a size. */
const sizes = new WeakMap<Blob, Promise<Size>>();

/** Pixel size of an image file, shared with any decode already under way. */
export function sizeOf(file: Blob): Promise<Size> {
  let p = sizes.get(file);
  if (!p) {
    p = createImageBitmap(file).then((b) => {
      const s = { w: b.width, h: b.height };
      b.close();
      return s;
    });
    sizes.set(file, p);
  }
  return p;
}

export class AssetStore {
  private map = new Map<string, Asset>();
  private listeners = new Set<() => void>();

  get(id: string) {
    return this.map.get(id);
  }

  /** Decodes a file (EXIF orientation applied) and stores it. */
  async add(file: Blob, id = newId("a")): Promise<Asset> {
    const pending = decode(file);
    if (!sizes.has(file))
      sizes.set(
        file,
        pending.then((b) => ({ w: b.width, h: b.height })),
      );
    const bitmap = await pending;
    return this.put({
      id,
      file,
      bitmap,
      width: bitmap.width,
      height: bitmap.height,
    });
  }

  /** Stores already decoded pixels (e.g. a live preview frame); the store owns them now. */
  addBitmap(
    bitmap: ImageBitmap,
    file: Blob = new Blob(),
    id = newId("a"),
  ): Asset {
    return this.put({
      id,
      file,
      bitmap,
      width: bitmap.width,
      height: bitmap.height,
    });
  }

  /** The stored asset for a file or bitmap, if it was added before (and marks it recently used). */
  byFile(file: Blob | ImageBitmap): Asset | undefined {
    for (const a of this.map.values())
      if (a.file === file || a.bitmap === file) {
        this.map.delete(a.id);
        this.map.set(a.id, a);
        return a;
      }
  }

  /** Frees assets beyond the `keep` most recent, never touching `inUse`. */
  prune(inUse: string[], keep: number) {
    const ids = [...this.map.keys()];
    for (const id of ids.slice(0, Math.max(0, ids.length - keep)))
      if (!inUse.includes(id)) this.remove(id);
  }

  remove(id: string) {
    const a = this.map.get(id);
    if (!a) return;
    if ("close" in a.bitmap) a.bitmap.close();
    this.map.delete(id);
  }

  private put(asset: Asset) {
    this.map.set(asset.id, asset);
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
