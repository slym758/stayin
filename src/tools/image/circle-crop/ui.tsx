"use client";

import { useState } from "react";
import { useI18n } from "@/i18n/client";
import { FileTool } from "@/components/tool/FileTool";
import { ColorField, Slider } from "@/components/tool/controls";
import type { ToolUiProps } from "@/components/tool/types";

const copy = {
  tr: { border: "Kenarlık", color: "Kenarlık rengi", none: "Yok", note: "Resmin ortasından kare alınır; dışı saydam PNG olur." },
  en: { border: "Border", color: "Border colour", none: "None", note: "A centred square is taken; the outside becomes transparent PNG." },
};

export default function CircleCrop({ toolId }: ToolUiProps) {
  const c = copy[useI18n().locale];
  const [border, setBorder] = useState(0);
  const [color, setColor] = useState("#ffffff");
  return (
    <FileTool
      toolId={toolId}
      options={{ border, color }}
      controls={
        <>
          <Slider label={c.border} value={border} min={0} max={10} step={0.5} display={(v) => (v ? `%${v}` : c.none)} onChange={setBorder} />
          {border > 0 && <ColorField label={c.color} value={color} onChange={setColor} />}
          <p className="text-graphite text-sm">{c.note}</p>
        </>
      }
    />
  );
}
