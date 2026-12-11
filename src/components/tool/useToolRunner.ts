"use client";

import { useCallback, useRef, useState } from "react";
import { runTool } from "@/core/runner";
import { useTool } from "@/components/CatalogProvider";

type State =
  | { status: "idle" }
  | { status: "working"; progress: number }
  | { status: "done"; outputs: File[] }
  | { status: "error"; message: string };

/** Runs a tool's headless logic and tracks progress, result and errors. */
export function useToolRunner(toolId: string) {
  const meta = useTool(toolId);
  const [state, setState] = useState<State>({ status: "idle" });
  const runId = useRef(0);

  const run = useCallback(
    async (files: File[], options: Record<string, unknown>) => {
      const id = ++runId.current;
      setState({ status: "working", progress: 0 });
      // Worker progress arrives on its own message channel, so a late progress
      // message can land after the result; once settled, ignore it.
      let settled = false;
      try {
        const outputs = await runTool(meta, files, options, (p) => {
          if (!settled && id === runId.current)
            setState({ status: "working", progress: p });
        });
        settled = true;
        if (id === runId.current) setState({ status: "done", outputs });
      } catch (e) {
        settled = true;
        if (id === runId.current)
          setState({
            status: "error",
            message: e instanceof Error ? e.message : String(e),
          });
      }
    },
    [meta],
  );

  const reset = useCallback(() => {
    runId.current++;
    setState({ status: "idle" });
  }, []);

  return { state, run, reset };
}
