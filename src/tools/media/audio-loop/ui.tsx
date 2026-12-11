"use client";

import { useState } from "react";
import { useI18n } from "@/i18n/client";
import { FileTool } from "@/components/tool/FileTool";
import { Slider } from "@/components/tool/controls";
import type { ToolUiProps } from "@/components/tool/types";

export default function Ui({ toolId }: ToolUiProps) {
  const tr = useI18n().locale === "tr";
  const [times, setTimes] = useState(3);
  return <FileTool toolId={toolId} options={{ times }} controls={<Slider label={tr ? "Kaç kez çalsın" : "Play how many times"} value={times} min={2} max={20} display={(v) => `×${v}`} onChange={setTimes} />} />;
}
