"use client";

import { useState } from "react";
import { useI18n } from "@/i18n/client";
import { FileTool } from "@/components/tool/FileTool";
import { Slider } from "@/components/tool/controls";
import type { ToolUiProps } from "@/components/tool/types";

export default function Ui({ toolId }: ToolUiProps) {
  const tr = useI18n().locale === "tr";
  const [gap, setGap] = useState(0);
  return <FileTool toolId={toolId} reorder options={{ gap }} controls={<Slider label={tr ? "Parçalar arası sessizlik" : "Silence between clips"} value={gap} min={0} max={5} step={0.25} display={(v) => `${v} s`} onChange={setGap} />} />;
}
