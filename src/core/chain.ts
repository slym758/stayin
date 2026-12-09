import type { RunContext, ToolMeta, ToolRunModule } from "./types";
import { acceptsFile, canConnect } from "./mime";

export interface ChainStep {
  toolId: string;
  options?: Record<string, unknown>;
}

export class ChainError extends Error {
  constructor(
    message: string,
    readonly stepIndex: number,
  ) {
    super(message);
    this.name = "ChainError";
  }
}

/** Tools whose input can take what `from` produces, for "send to…" menus. */
export function nextToolsFor(from: Pick<ToolMeta, "io" | "id">, all: ToolMeta[]): ToolMeta[] {
  return all.filter((t) => t.id !== from.id && t.chainable && canConnect(from.io.produces, t.io.accepts));
}

/** Check a chain before running it: every step must accept the previous output. */
export function validateChain(steps: ChainStep[], metas: ToolMeta[]): ChainError | null {
  for (let i = 0; i < steps.length; i++) {
    const meta = metas.find((m) => m.id === steps[i].toolId);
    if (!meta) return new ChainError(`Unknown tool "${steps[i].toolId}"`, i);
    if (!meta.chainable) return new ChainError(`"${meta.id}" can't be used in a chain`, i);
    if (i > 0) {
      const prev = metas.find((m) => m.id === steps[i - 1].toolId)!;
      if (!canConnect(prev.io.produces, meta.io.accepts)) {
        return new ChainError(`"${meta.id}" can't open what "${prev.id}" makes`, i);
      }
    }
  }
  return null;
}

/**
 * Run tools one after another, feeding each step's output files to the
 * next. `load` returns a tool's run module (directly or via a worker).
 */
export async function runChain(
  steps: ChainStep[],
  input: File[],
  metas: ToolMeta[],
  load: (toolId: string) => Promise<ToolRunModule<Record<string, unknown>>>,
  ctx: RunContext & { onStep?: (index: number, output: File[]) => void } = {},
): Promise<File[]> {
  const problem = validateChain(steps, metas);
  if (problem) throw problem;
  let files = input;
  for (let i = 0; i < steps.length; i++) {
    ctx.signal?.throwIfAborted();
    const meta = metas.find((m) => m.id === steps[i].toolId)!;
    const usable = files.filter((f) => acceptsFile(meta.io.accepts, f));
    if (usable.length === 0) throw new ChainError(`Nothing for "${meta.id}" to open`, i);
    const mod = await load(meta.id);
    files = await mod.run(usable, { ...mod.defaults, ...steps[i].options }, {
      signal: ctx.signal,
      onProgress: (p) => ctx.onProgress?.((i + p) / steps.length),
    });
    ctx.onStep?.(i, files);
  }
  return files;
}
