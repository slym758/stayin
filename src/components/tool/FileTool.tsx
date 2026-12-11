"use client";

import { useEffect, useState, type ReactNode } from "react";
import { useI18n } from "@/i18n/client";
import { format } from "@/i18n";
import { takeHandoff } from "@/core/handoff";
import { useTool } from "@/components/CatalogProvider";
import { Dropzone } from "./Dropzone";
import { ResultFiles } from "./ResultFiles";
import { useToolRunner } from "./useToolRunner";
import { Button } from "@/components/ui/Button";
import { FileList } from "./FileList";
import { ImageEditor } from "./ImageEditor";

interface Props<O> {
  toolId: string;
  options: O;
  /** Option controls shown once files are chosen. */
  controls: ReactNode;
  compareSizes?: boolean;
  /** Show the input list with move up/down, remove and add (order matters, e.g. merging). */
  reorder?: boolean;
  /** Interactive area above the results (e.g. a crop box), given the chosen files. */
  stage?: (files: File[]) => ReactNode;
}

/**
 * The standard "files in → files out" tool: drop files, adjust options,
 * see results update live, download or send them on to the next tool.
 * Most image, PDF and file tools only need to provide their controls.
 */
export function FileTool<O extends Record<string, unknown>>({
  toolId,
  options,
  controls,
  compareSizes,
  reorder,
  stage,
}: Props<O>) {
  const { t } = useI18n();
  const meta = useTool(toolId);
  const [files, setFiles] = useState<File[]>(() => takeHandoff(toolId) ?? []);
  const { state, frame, run, reset } = useToolRunner(toolId);
  const optionsKey = JSON.stringify(options);
  // The last finished result stays on the canvas while the next one is made.
  const [last, setLast] = useState<File[]>([]);
  if (state.status === "done" && state.outputs !== last) setLast(state.outputs);

  // One image in, one image out: the large editor workspace, with a live
  // preview that updates as soon as the new pixels are drawn.
  const imageOut = meta.produces.every((p) => p.startsWith("image/"));
  const live =
    files.length === 1 &&
    files[0].type.startsWith("image/") &&
    imageOut &&
    !reorder;
  const editor = live && last.length <= 1;

  useEffect(() => {
    if (!files.length) return;
    // Clicks start at once; a burst (slider drag, typing) is coalesced, and
    // the live run gives way to the next one by itself.
    const timer = setTimeout(
      () => void run(files, JSON.parse(optionsKey), live),
      live ? 16 : 150,
    );
    return () => clearTimeout(timer);
  }, [files, optionsKey, run, live]);

  if (!files.length) {
    return (
      <Dropzone
        accepts={meta.accepts}
        multiple={meta.multiple}
        onFiles={setFiles}
      />
    );
  }

  const reset_ = () => {
    reset();
    setLast([]);
    setFiles([]);
  };

  if (editor) {
    return (
      <ImageEditor
        toolId={toolId}
        input={files[0]}
        output={last[0]}
        frame={frame}
        working={state.status === "working"}
        progress={state.status === "working" ? state.progress : 0}
        error={
          state.status === "error"
            ? (t.errors[state.message] ??
              format(t.result.failed, { reason: state.message }))
            : undefined
        }
        compareSizes={compareSizes}
        stage={stage?.(files)}
        controls={controls}
        onReset={reset_}
      />
    );
  }

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_300px]">
      <div className="order-2 space-y-6 lg:order-1">
        {stage?.(files)}
        {state.status === "working" && (
          <div
            className="rounded-[20px] border border-ink bg-chalk p-4"
            aria-live="polite"
          >
            <p className="text-sm font-medium">{t.result.working}</p>
            <div className="bg-line mt-3 h-2.5 overflow-hidden rounded-full">
              <div
                className="h-full rounded-full bg-[linear-gradient(90deg,var(--blob2),var(--blob3),var(--blob1))] transition-[width]"
                style={{ width: `${Math.round(state.progress * 100)}%` }}
              />
            </div>
          </div>
        )}
        {state.status === "error" && (
          <p
            role="alert"
            className="text-danger rounded-[18px] border border-current p-4"
          >
            {t.errors[state.message] ??
              format(t.result.failed, { reason: state.message })}
          </p>
        )}
        {state.status === "done" && (
          <ResultFiles
            toolId={toolId}
            inputs={files}
            outputs={state.outputs}
            compareSizes={compareSizes}
          />
        )}
      </div>
      <aside className="order-1 space-y-5 rounded-[22px] border border-ink bg-chalk p-4 lg:sticky lg:top-20 lg:order-2 lg:self-start">
        {reorder && (
          <FileList files={files} accepts={meta.accepts} onChange={setFiles} />
        )}
        {controls}
        <Button className="w-full" onClick={reset_}>
          {t.result.reset}
        </Button>
      </aside>
    </div>
  );
}
