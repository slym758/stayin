import { defineRun } from "@/core/define";
import { readPixels, writePixels } from "../_lib/bitmap";
import { chromaKey } from "../_lib/keying";

export default defineRun<{ key: "green" | "blue"; strength: number; softness: number; spill: boolean }>({
  defaults: { key: "green", strength: 60, softness: 12, spill: true },
  async run(files, o, ctx) {
    const out: File[] = [];
    for (const [i, file] of files.entries()) {
      const img = await readPixels(file);
      chromaKey(img, o.key, o.strength, o.softness, o.spill);
      out.push(await writePixels(img, "image/png", file.name, "-keyed"));
      ctx?.onProgress?.((i + 1) / files.length);
    }
    return out;
  },
});
