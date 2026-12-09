import { defineRun } from "@/core/define";
import { cloneImg } from "./pixels";
import { effect, effectDefaults, paramsFor, type EffectId } from "./effects";
import { outputType, readPixels, writePixels } from "./bitmap";

/** A run module for tools built from one or more effects in effects.ts. */
export function effectRun(ids: EffectId[]) {
  return defineRun<Record<string, number | string | boolean>>({
    defaults: effectDefaults(ids),
    async run(files, options, ctx) {
      const id = (ids.includes(options.effect as EffectId) ? options.effect : ids[0]) as EffectId;
      const fx = effect(id);
      const p = paramsFor(id, options);
      const out: File[] = [];
      for (const [k, file] of files.entries()) {
        const src = await readPixels(file);
        const variants = fx.variants?.(p) ?? [undefined];
        for (const v of variants) {
          const img = variants.length > 1 ? cloneImg(src) : src;
          const result = fx.apply(img, p, v) ?? img;
          out.push(await writePixels(result, outputType(file.type), file.name, `-${v ?? id}`));
        }
        ctx?.onProgress?.((k + 1) / files.length);
      }
      return out;
    },
  });
}
