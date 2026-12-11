"use client";

import { useEffect, useId, useMemo, useState, type ReactNode } from "react";
import { useI18n } from "@/i18n/client";
import { format } from "@/i18n";
import { downloadFile } from "@/core/files";
import { takeHandoff } from "@/core/handoff";
import { CopyButton } from "@/components/ui/CopyButton";
import { Button } from "@/components/ui/Button";

interface Props {
  toolId: string;
  /** Pure text → text function; throw an Error to show a message instead. */
  transform: (input: string) => string;
  controls?: ReactNode;
  sample?: string;
  inputLabel?: string;
  outputLabel?: string;
  outputName?: string;
  outputType?: string;
  mono?: boolean;
}

/**
 * The standard "text in → text out" tool with live output, copy and download.
 * Text sent from another tool arrives through the hand-off.
 */
export function TextTool({
  toolId,
  transform,
  controls,
  sample = "",
  inputLabel,
  outputLabel,
  outputName = "result.txt",
  outputType = "text/plain",
  mono = true,
}: Props) {
  const { t } = useI18n();
  const inId = useId();
  const [text, setText] = useState(sample);
  const [handoff] = useState(() => takeHandoff(toolId));
  useEffect(() => {
    if (handoff?.[0]) void handoff[0].text().then(setText);
  }, [handoff]);

  const result = useMemo(() => {
    try {
      return { ok: true as const, text: transform(text) };
    } catch (e) {
      return {
        ok: false as const,
        text: e instanceof Error ? e.message : String(e),
      };
    }
  }, [text, transform]);

  const box = `w-full resize-y rounded-[18px] border p-3 text-sm leading-relaxed ${mono ? "font-mono" : ""}`;

  return (
    <div className="space-y-4">
      {controls && (
        <div className="flex flex-wrap items-end gap-x-6 gap-y-3">
          {controls}
        </div>
      )}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <div>
          <div className="mb-1 flex items-center justify-between">
            <label htmlFor={inId} className="text-sm font-medium">
              {inputLabel ?? t.common.input}
            </label>
            <button
              type="button"
              className="text-graphite text-sm underline-offset-4 hover:underline"
              onClick={() => setText("")}
            >
              {t.common.clear}
            </button>
          </div>
          <textarea
            id={inId}
            spellCheck={false}
            value={text}
            onChange={(e) => setText(e.currentTarget.value)}
            className={`${box} border-ink bg-paper h-72`}
          />
        </div>
        <div>
          <p className="mb-1 text-sm font-medium">
            {outputLabel ?? t.common.output}
          </p>
          <textarea
            readOnly
            aria-label={outputLabel ?? t.common.output}
            value={
              result.ok
                ? result.text
                : format(t.result.failed, { reason: result.text })
            }
            className={`${box} bg-chalk h-72 ${result.ok ? "border-ink" : "border-danger text-danger"}`}
          />
          <div className="mt-2 flex flex-wrap gap-2">
            <CopyButton text={result.ok ? result.text : ""} />
            <Button
              disabled={!result.ok || !result.text}
              onClick={() =>
                downloadFile(
                  new Blob([result.text], { type: outputType }),
                  outputName,
                )
              }
            >
              {t.common.download}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
