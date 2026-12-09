import { zipSync, type Zippable } from "fflate";
import { defineRun } from "@/core/define";

/** "a.txt", "a.txt" → "a.txt", "a (2).txt" */
export function uniqueNames(names: string[]): string[] {
  const seen = new Map<string, number>();
  return names.map((n) => {
    const count = (seen.get(n) ?? 0) + 1;
    seen.set(n, count);
    if (count === 1) return n;
    const dot = n.lastIndexOf(".");
    return dot > 0 ? `${n.slice(0, dot)} (${count})${n.slice(dot)}` : `${n} (${count})`;
  });
}

export default defineRun<{ level: 0 | 6 | 9; name: string }>({
  defaults: { level: 6, name: "archive" },
  async run(files, { level, name }, ctx) {
    const entries: Zippable = {};
    const names = uniqueNames(files.map((f) => f.name));
    for (const [i, f] of files.entries()) {
      // Already-compressed formats gain nothing from Deflate; store them as is.
      const stored = /\.(jpe?g|png|webp|avif|gif|mp[34]|m4a|webm|zip|gz|7z|rar|pdf|docx|xlsx|pptx)$/i.test(f.name);
      entries[names[i]] = [new Uint8Array(await f.arrayBuffer()), { level: stored ? 0 : level, mtime: f.lastModified || Date.now() }];
      ctx?.onProgress?.(((i + 1) / files.length) * 0.8);
    }
    const zip = zipSync(entries);
    ctx?.onProgress?.(1);
    return [new File([zip as BlobPart], `${(name.trim() || "archive").replace(/\.zip$/i, "")}.zip`, { type: "application/zip" })];
  },
});
