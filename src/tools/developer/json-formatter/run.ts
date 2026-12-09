import { defineRun } from "@/core/define";
import { renameFor } from "@/core/files";

export type Indent = 2 | 4 | "tab" | 0;

function sortDeep(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(sortDeep);
  if (value && typeof value === "object") {
    return Object.fromEntries(
      Object.keys(value as object)
        .sort()
        .map((k) => [k, sortDeep((value as Record<string, unknown>)[k])]),
    );
  }
  return value;
}

/** Pure formatter, shared by the UI (live preview) and the chain runner. */
export function formatJson(text: string, indent: Indent, sortKeys: boolean): string {
  const parsed: unknown = JSON.parse(text);
  const value = sortKeys ? sortDeep(parsed) : parsed;
  return JSON.stringify(value, null, indent === "tab" ? "\t" : indent);
}

export default defineRun<{ indent: Indent; sortKeys: boolean }>({
  defaults: { indent: 2, sortKeys: false },
  async run(files, { indent, sortKeys }) {
    return Promise.all(
      files.map(async (file) => {
        const text = formatJson(await file.text(), indent, sortKeys);
        return new File([text], renameFor(file.name, "application/json"), { type: "application/json" });
      }),
    );
  },
});
