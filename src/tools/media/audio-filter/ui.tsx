"use client";

import { useState } from "react";
import { useI18n } from "@/i18n/client";
import { FileTool } from "@/components/tool/FileTool";
import { Choice, Slider } from "@/components/tool/controls";
import type { ToolUiProps } from "@/components/tool/types";

export default function Ui({ toolId }: ToolUiProps) {
  const tr = useI18n().locale === "tr";
  const [kind, setKind] = useState<"low" | "high">("low");
  const [cutoff, setCutoff] = useState(1000);
  return (
    <FileTool toolId={toolId} options={{ kind, cutoff }} controls={<>
      <Choice label={tr ? "Filtre" : "Filter"} value={kind} onChange={(v) => setKind(v as "low" | "high")} options={[{ value: "low", label: tr ? "Alçak geçiren (tizleri kıs)" : "Low-pass (cut highs)" }, { value: "high", label: tr ? "Yüksek geçiren (basları kıs)" : "High-pass (cut lows)" }]} />
      <Slider label={tr ? "Kesim frekansı" : "Cutoff frequency"} value={cutoff} min={40} max={12000} step={10} display={(v) => (v >= 1000 ? `${(v / 1000).toFixed(1)} kHz` : `${v} Hz`)} onChange={setCutoff} />
      <p className="text-graphite text-sm">{tr ? "Uğultu ve rüzgâr sesini azaltmak için yüksek geçiren (80–120 Hz), cızırtıyı ya da \"boğuk/telefon\" etkisi için alçak geçiren kullan." : "Use high-pass (80–120 Hz) to reduce rumble and wind, low-pass for hiss or a muffled \"phone\" effect."}</p>
    </>} />
  );
}
