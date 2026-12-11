"use client";

import { useState } from "react";
import { useI18n } from "@/i18n/client";
import { FileTool } from "@/components/tool/FileTool";
import { Slider } from "@/components/tool/controls";
import type { ToolUiProps } from "@/components/tool/types";

export default function Ui({ toolId }: ToolUiProps) {
  const tr = useI18n().locale === "tr";
  const [delay, setDelay] = useState(0.3);
  const [decay, setDecay] = useState(0.45);
  return <FileTool toolId={toolId} options={{ delay, decay }} controls={<><Slider label={tr ? "Gecikme" : "Delay"} value={delay} min={0.05} max={1.5} step={0.05} display={(v) => `${v.toFixed(2)} s`} onChange={setDelay} /><Slider label={tr ? "Geri besleme (her yankı ne kadar sessiz)" : "Feedback (how quiet each repeat is)"} value={decay} min={0.1} max={0.85} step={0.05} display={(v) => `×${v.toFixed(2)}`} onChange={setDecay} /></>} />;
}
