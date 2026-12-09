"use client";

import { useState } from "react";
import { useI18n } from "@/i18n/client";
import { FileTool } from "@/components/tool/FileTool";
import { Choice, NumberField } from "@/components/tool/controls";
import type { ToolUiProps } from "@/components/tool/types";

const copy = {
  tr: { width: "Genişlik", presets: "Hazır boyutlar", bg: "Arka plan", transparent: "Saydam", white: "Beyaz" },
  en: { width: "Width", presets: "Presets", bg: "Background", transparent: "Transparent", white: "White" },
};

export default function SvgToPng({ toolId }: ToolUiProps) {
  const c = copy[useI18n().locale];
  const [width, setWidth] = useState(1024);
  const [background, setBackground] = useState<"transparent" | "white">("transparent");
  return (
    <FileTool
      toolId={toolId}
      options={{ width, background }}
      controls={
        <>
          <Choice label={c.presets} value={width} onChange={setWidth} options={[64, 256, 512, 1024, 2048, 4096].map((v) => ({ value: v, label: String(v) }))} />
          <NumberField label={c.width} value={width} min={1} max={8192} unit="px" onChange={setWidth} />
          <Choice label={c.bg} value={background} onChange={setBackground} options={[{ value: "transparent", label: c.transparent }, { value: "white", label: c.white }]} />
        </>
      }
    />
  );
}
