"use client";

import { useCallback, useState } from "react";
import { useI18n } from "@/i18n/client";
import { defaults, type Op, type Values } from "@/ops/types";
import { TextTool } from "./TextTool";
import { Choice, NumberField, TextField, Toggle } from "./controls";
import type { ToolUiProps } from "./types";

/** Page for any text op: controls are built from the op's params. */
export function OpTool({ toolId, op }: ToolUiProps & { op: Op }) {
  const { locale } = useI18n();
  const [p, setP] = useState<Values>(() => defaults(op));
  const set = (k: string) => (v: string | number | boolean) =>
    setP((o) => ({ ...o, [k]: v }));
  const transform = useCallback(
    (t: string) => op.fn(t, p, locale),
    [op, p, locale],
  );
  const lbl = (l: string | { tr: string; en: string }) =>
    typeof l === "string" ? l : l[locale];
  const controls = op.params?.map((q) => {
    const label = q.label[locale];
    switch (q.kind) {
      case "choice":
        return (
          <Choice
            key={q.key}
            label={label}
            value={String(p[q.key])}
            onChange={set(q.key)}
            options={q.options.map((o) => ({
              value: o.value,
              label: lbl(o.label),
            }))}
          />
        );
      case "toggle":
        return (
          <Toggle
            key={q.key}
            label={label}
            checked={p[q.key] === true}
            onChange={set(q.key)}
          />
        );
      case "text":
        return (
          <TextField
            key={q.key}
            label={label}
            value={String(p[q.key])}
            mono={q.mono}
            onChange={set(q.key)}
          />
        );
      case "number":
        return (
          <NumberField
            key={q.key}
            label={label}
            value={Number(p[q.key])}
            min={q.min}
            max={q.max}
            onChange={set(q.key)}
          />
        );
    }
  });
  return (
    <TextTool
      toolId={toolId}
      mono={op.mono ?? true}
      sample={op.sample[locale]}
      transform={transform}
      controls={controls}
      outputName={op.out?.name}
      outputType={op.out?.type}
    />
  );
}
