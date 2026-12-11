"use client";

import { useCallback, useRef, useState } from "react";
import { runTool } from "@/core/runner";
import { isStale } from "@/core/imaging";
import { useTool } from "@/components/CatalogProvider";

type State =
  | { status: "idle" }
  | { status: "working"; progress: number }
  | { status: "done"; outputs: File[] }
  | { status: "error"; message: string };

/**
 * Runs a tool's headless logic and tracks progress, result and errors.
 * With `live`, `frame` holds the newest drawn pixels as soon as they exist,
 * ahead of the encoded file (see core/imaging).
 */
export function useToolRunner(toolId: string) {
  const { id: metaId, worker } = useTool(toolId);
  const [state, setState] = useState<State>({ status: "idle" });
  const [frame, setFrame] = useState<ImageBitmap | null>(null);
  const runId = useRef(0);

  const run = useCallback(
    async (files: File[], options: Record<string, unknown>, live = false) => {
      const id = ++runId.current;
      setState((s) =>
        s.status === "working" ? s : { status: "working", progress: 0 },
      );
      // Worker progress arrives on its own message channel, so a late progress
      // message can land after the result; once settled, ignore it.
      let settled = false;
      try {
        const outputs = await runTool(
          { id: metaId, worker },
          files,
          options,
          (p) => {
            if (!settled && id === runId.current)
              setState({ status: "working", progress: p });
          },
          live
            ? (f) => {
                if (id === runId.current) setFrame(f);
                else f.close();
              }
            : undefined,
        );
        settled = true;
        if (id === runId.current) setState({ status: "done", outputs });
      } catch (e) {
        settled = true;
        // A newer run took over; it reports instead.
        if (id === runId.current && !isStale(e))
          setState({
            status: "error",
            message: e instanceof Error ? e.message : String(e),
          });
      }
    },
    // Stable across catalog updates (summaries load later), so no extra runs.
    [metaId, worker],
  );

  const reset = useCallback(() => {
    runId.current++;
    setState({ status: "idle" });
    setFrame(null);
  }, []);

  return { state, frame, run, reset };
}
