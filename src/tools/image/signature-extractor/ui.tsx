"use client";

import { useState } from "react";
import { useI18n } from "@/i18n/client";
import { FileTool } from "@/components/tool/FileTool";
import { Choice, ColorField, Slider, Toggle } from "@/components/tool/controls";
import type { ToolUiProps } from "@/components/tool/types";

const copy = {
  tr: { threshold: "Hassasiyet", ink: "Mürekkep rengi", custom: "Özel renk", trim: "İmzanın çevresini kırp", note: "Beyaz kâğıda koyu kalemle atılmış imzayı iyi ışıkta, gölgesiz fotoğrafla. Kâğıttaki gölgeler kalıyorsa hassasiyeti düşür.", black: "Siyah", blue: "Mavi tükenmez", navy: "Lacivert" },
  en: { threshold: "Sensitivity", ink: "Ink colour", custom: "Custom colour", trim: "Crop around the signature", note: "Photograph a dark-pen signature on white paper in good light, without shadows. If paper shadows remain, lower the sensitivity.", black: "Black", blue: "Blue ballpoint", navy: "Navy" },
};
const INKS = { black: "#111111", blue: "#1f3fbf", navy: "#1a2a6c" } as const;

export default function SignatureExtractor({ toolId }: ToolUiProps) {
  const c = copy[useI18n().locale];
  const [threshold, setThreshold] = useState(150);
  const [ink, setInk] = useState<string>(INKS.navy);
  const [trim, setTrim] = useState(true);
  const preset = (Object.keys(INKS) as (keyof typeof INKS)[]).find((k) => INKS[k] === ink) ?? "custom";
  return (
    <FileTool
      toolId={toolId}
      options={{ threshold, ink, trim }}
      controls={
        <>
          <Slider label={c.threshold} value={threshold} min={60} max={230} onChange={setThreshold} />
          <Choice<string> label={c.ink} value={preset} onChange={(k) => k !== "custom" && setInk(INKS[k as keyof typeof INKS])} options={[...(Object.keys(INKS) as (keyof typeof INKS)[]).map((k) => ({ value: k, label: c[k] })), { value: "custom", label: c.custom }]} />
          {preset === "custom" && <ColorField label={c.ink} value={ink} onChange={setInk} />}
          <Toggle label={c.trim} checked={trim} onChange={setTrim} />
          <p className="text-graphite text-sm">{c.note}</p>
        </>
      }
    />
  );
}
