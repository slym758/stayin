"use client";

import * as Comlink from "comlink";
import type { ToolMeta, ToolRunModule } from "./types";
import type { ToolWorkerApi } from "./worker/tool.worker";
import { runLoaders } from "@/tools/run-loaders.generated";

let worker: Worker | null = null;
let api: Comlink.Remote<ToolWorkerApi> | null = null;

function getWorker() {
  if (!api) {
    worker = new Worker(new URL("./worker/tool.worker.ts", import.meta.url), { type: "module" });
    api = Comlink.wrap<ToolWorkerApi>(worker);
  }
  return api;
}

/** Stop whatever the worker is doing; the next run starts a fresh one. */
export function cancelWorker() {
  worker?.terminate();
  worker = null;
  api = null;
}

/**
 * Run a tool's headless logic. Heavy tools (meta.worker) run in a Web Worker;
 * light ones run on the main thread to skip the worker start-up cost.
 */
export async function runTool(
  meta: Pick<ToolMeta, "id" | "worker">,
  files: File[],
  options: Record<string, unknown> = {},
  onProgress?: (fraction: number) => void,
): Promise<File[]> {
  if (meta.worker && typeof Worker !== "undefined") {
    return getWorker().run(meta.id, files, options, onProgress ? Comlink.proxy(onProgress) : undefined);
  }
  const mod = await loadRun(meta.id);
  return mod.run(files, { ...mod.defaults, ...options }, { onProgress });
}

export async function loadRun(toolId: string): Promise<ToolRunModule<Record<string, unknown>>> {
  const load = runLoaders[toolId];
  if (!load) throw new Error(`"${toolId}" has no run module`);
  return load();
}
