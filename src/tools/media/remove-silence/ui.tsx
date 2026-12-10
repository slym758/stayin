"use client";

import { useState } from "react";
import { useI18n } from "@/i18n/client";
import { FileTool } from "@/components/tool/FileTool";
import { Slider } from "@/components/tool/controls";
import type { ToolUiProps } from "@/components/tool/types";

export default function Ui({ toolId }: ToolUiProps) {
  const tr = useI18n().locale === "tr";
  const [threshold, setT] = useState(-45);
  const [min, setMin] = useState(0.6);
  const [pad, setPad] = useState(0.15);
  return (
    <FileTool toolId={toolId} compareSizes options={{ threshold, min, pad }} controls={<>
      <Slider label={tr ? "Sessizlik eşiği" : "Silence threshold"} value={threshold} min={-70} max={-20} display={(v) => `${v} dB`} onChange={setT} />
      <Slider label={tr ? "En kısa sessizlik" : "Shortest silence"} value={min} min={0.2} max={3} step={0.1} display={(v) => `${v.toFixed(1)} s`} onChange={setMin} />
      <Slider label={tr ? "Kenarlarda bırakılan" : "Kept at edges"} value={pad} min={0} max={0.5} step={0.05} display={(v) => `${v.toFixed(2)} s`} onChange={setPad} />
    </>} />
  );
}
