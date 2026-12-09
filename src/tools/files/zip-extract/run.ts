import { unzipSync } from "fflate";
import { defineRun } from "@/core/define";
import { typeFromName } from "@/core/files";

/** Entries that are folders or macOS metadata, not real files. */
export function isJunk(path: string): boolean {
  return path.endsWith("/") || path.startsWith("__MACOSX/") || /(^|\/)\.DS_Store$/.test(path);
}

export default defineRun<Record<string, never>>({
  defaults: {},
  async run(files) {
    const out: File[] = [];
    for (const f of files) {
      const entries = unzipSync(new Uint8Array(await f.arrayBuffer()));
      for (const [path, data] of Object.entries(entries)) {
        if (isJunk(path)) continue;
        // Keep the folder in the name so same-named files in different folders stay apart.
        out.push(new File([data as BlobPart], path.replace(/\//g, " › "), { type: typeFromName(path) }));
      }
    }
    return out;
  },
});
