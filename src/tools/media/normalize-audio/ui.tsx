"use client";

import { useState } from "react";
import { useI18n } from "@/i18n/client";
import { FileTool } from "@/components/tool/FileTool";
import { Slider } from "@/components/tool/controls";
import type { ToolUiProps } from "@/components/tool/types";

export default function Ui({ toolId }: ToolUiProps) {
  const tr = useI18n().locale === "tr";
  const [target, setTarget] = useState(-1);
  return <FileTool toolId={toolId} options={{ target }} controls={<Slider label={tr ? "Hedef tepe seviyesi" : "Target peak level"} value={target} min={-12} max={0} step={0.5} display={(v) => `${v} dBFS`} onChange={setTarget} />} />;
}
