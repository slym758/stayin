import type { ToolMeta, ToolRunModule } from "./types";

/** Typed helper for a tool's meta.ts default export. */
export function defineTool(meta: ToolMeta): ToolMeta {
  return meta;
}

/** Typed helper for a tool's run.ts. */
export function defineRun<O>(mod: ToolRunModule<O>): ToolRunModule<O> {
  return mod;
}
