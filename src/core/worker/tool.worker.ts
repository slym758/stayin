/// <reference lib="webworker" />
import * as Comlink from "comlink";
import { runLoaders } from "@/tools/run-loaders.generated";

/** Runs any chainable tool off the main thread so the page stays responsive. */
const api = {
  async run(
    toolId: string,
    files: File[],
    options: Record<string, unknown>,
    onProgress?: (fraction: number) => void,
  ): Promise<File[]> {
    const load = runLoaders[toolId];
    if (!load) throw new Error(`No run module for "${toolId}"`);
    const mod = await load();
    return mod.run(files, { ...mod.defaults, ...options }, { onProgress });
  },
};

export type ToolWorkerApi = typeof api;
Comlink.expose(api);
