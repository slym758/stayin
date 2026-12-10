"use client";

import { useState } from "react";
import { useI18n } from "@/i18n/client";
import { FileTool } from "@/components/tool/FileTool";
import { Slider } from "@/components/tool/controls";
import type { ToolUiProps } from "@/components/tool/types";

export default function Ui({ toolId }: ToolUiProps) {
  const tr = useI18n().locale === "tr";
  const [db, setDb] = useState(6);
  return <FileTool toolId={toolId} options={{ db }} controls={<><Slider label={tr ? "Ses düzeyi değişimi" : "Volume change"} value={db} min={-24} max={24} display={(v) => `${v > 0 ? "+" : ""}${v} dB · ×${(10 ** (v / 20)).toFixed(2)}`} onChange={setDb} /><p className="text-graphite text-sm">{tr ? "+6 dB yaklaşık iki kat yüksek demek. Taşan tepeler kırpılır; temiz sonuç için normalleştirmeyi dene." : "+6 dB is about twice as loud. Peaks that overflow are clipped; try normalising for a clean result."}</p></>} />;
}
