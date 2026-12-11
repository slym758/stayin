/// <reference lib="webworker" />
import * as Comlink from "comlink";
import { runLoaders } from "@/tools/run-loaders.generated";
import { interactiveRun } from "../imaging";

/** Runs any chainable tool off the main thread so the page stays responsive. */
const api = {
  async run(
    toolId: string,
    files: File[],
    options: Record<string, unknown>,
    onProgress?: (fraction: number) => void,
    preview?: (frame: ImageBitmap) => void,
  ): Promise<File[]> {
    const load = runLoaders[toolId];
    if (!load) throw new Error(`No run module for "${toolId}"`);
    const mod = await load();
    const go = () =>
      mod.run(files, { ...mod.defaults, ...options }, { onProgress });
    // The frame is handed over to the page, not copied.
    return preview
      ? interactiveRun((f) => preview(Comlink.transfer(f, [f])), go)
      : go();
  },
};

export type ToolWorkerApi = typeof api;
Comlink.expose(api);
