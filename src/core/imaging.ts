/**
 * Shared image decode / encode for tool runs, main thread and workers alike.
 *
 * Why: re-running a tool on a 4K image used to spend ~0.15 s decoding the
 * input again and ~1.1 s encoding a PNG, while the drawing itself took a few
 * milliseconds. Here:
 * - decodes are cached per file, so tweaking a setting never decodes again;
 * - the first encode of an interactive run hands its pixels to the live
 *   preview before encoding, so the screen updates as soon as drawing is done;
 * - an encode that a newer run has overtaken is dropped instead of finished.
 */

type Frame = (frame: ImageBitmap) => void;

export class StaleRunError extends Error {
  constructor() {
    super("stale-run");
    this.name = "AbortError";
  }
}

/* ───────────── interactive runs ───────────── */

let generation = 0;
/** The run allowed to reach its preview: only one at a time, so frames never mix. */
let active: {
  gen: number;
  preview: Frame;
  shown: boolean;
  open: () => void;
} | null = null;
let gate: Promise<void> = Promise.resolve();

/**
 * Runs `fn` as an interactive run: newer calls make it stale, and its first
 * encode shows the pixels through `preview`. A run waits until the one before
 * it has shown its frame (or ended), which keeps frames in order.
 */
export async function interactiveRun<T>(
  preview: Frame,
  fn: () => Promise<T>,
): Promise<T> {
  const gen = ++generation;
  const before = gate;
  let open!: () => void;
  gate = new Promise((r) => (open = r));
  try {
    await before;
    if (gen !== generation) throw new StaleRunError();
    active = { gen, preview, shown: false, open };
    return await fn();
  } finally {
    if (active?.gen === gen) active = null;
    open();
  }
}

export const isStale = (e: unknown) =>
  e instanceof Error && e.name === "AbortError";

/* ───────────── decode ───────────── */

const cache = new Map<Blob, Promise<ImageBitmap>>();
const CACHE_SIZE = 3;

/**
 * Decoded copy of an image file. Repeated calls for the same file reuse one
 * decode (copying a bitmap is cheap). The caller owns the returned bitmap.
 */
export async function decodeImage(
  file: Blob,
  options?: ImageBitmapOptions,
): Promise<ImageBitmap> {
  if (options) return createImageBitmap(file, options);
  let hit = cache.get(file);
  if (hit) {
    // Most recently used goes last.
    cache.delete(file);
  } else {
    hit = createImageBitmap(file);
    hit.catch(() => cache.delete(file));
  }
  cache.set(file, hit);
  while (cache.size > CACHE_SIZE) {
    const [oldest, p] = cache.entries().next().value!;
    cache.delete(oldest);
    void p.then((b) => b.close()).catch(() => {});
  }
  return createImageBitmap(await hit);
}

/* ───────────── encode ───────────── */

/**
 * Encodes a canvas. In an interactive run the first encode shows its pixels
 * first, waits a moment for a follow-up change, and is skipped if one came.
 */
export async function encodeCanvas(
  canvas: OffscreenCanvas,
  type: string,
  quality?: number,
): Promise<Blob> {
  const run = active && !active.shown ? active : null;
  if (run) {
    run.shown = true;
    run.preview(await createImageBitmap(canvas));
    // The next run may start drawing now.
    run.open();
    // A slider drag or typing sends a burst of changes: let the next one take over.
    await new Promise((r) => setTimeout(r, 120));
    if (run.gen !== generation) throw new StaleRunError();
  }
  const blob = await canvas.convertToBlob({ type, quality });
  if (run && run.gen !== generation) throw new StaleRunError();
  return blob;
}
