import { defineRun } from "@/core/define";
import { renameFor } from "@/core/files";
import { eachImage, pngBytes, squareIcon, stepDown } from "../_lib/compose";
import { encodeIco } from "../_lib/ico";

export default defineRun<{ sizes: number[]; fit: "contain" | "cover" }>({
  defaults: { sizes: [16, 32, 48, 256], fit: "contain" },
  run: (files, { sizes, fit }, ctx) =>
    eachImage(files, ctx, async (bitmap, file) => {
      const list = [...new Set(sizes)].filter((s) => s >= 16 && s <= 256).sort((a, b) => a - b);
      const master = squareIcon(bitmap, 512, fit, null);
      const ico = encodeIco(await Promise.all(list.map(async (size) => ({ size, png: await pngBytes(stepDown(master, size)) }))));
      return new File([ico as BlobPart], renameFor(file.name, "image/x-icon"), { type: "image/x-icon" });
    }),
});
