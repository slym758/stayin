import { defineRun } from "./define";
import { renameFor } from "./files";

/**
 * Build a chainable run module from a pure text transform, so text tools
 * share one implementation between their UI and the chain runner.
 */
export function textRun<O>(defaults: O, transform: (text: string, options: O) => string, outType = "text/plain") {
  return defineRun<O>({
    defaults,
    async run(files, options) {
      return Promise.all(
        files.map(async (f) => new File([transform(await f.text(), options)], renameFor(f.name, outType), { type: outType })),
      );
    },
  });
}
