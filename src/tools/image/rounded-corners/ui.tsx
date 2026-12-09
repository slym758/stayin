"use client";

import { useState } from "react";
import { useI18n } from "@/i18n/client";
import { FileTool } from "@/components/tool/FileTool";
import { Slider } from "@/components/tool/controls";
import type { ToolUiProps } from "@/components/tool/types";

const copy = {
  tr: { radius: "Köşe yuvarlaklığı", note: "Köşeler saydam olacağı için sonuç PNG olarak kaydedilir." },
  en: { radius: "Corner radius", note: "The corners become transparent, so the result is saved as PNG." },
};

export default function RoundedCorners({ toolId }: ToolUiProps) {
  const c = copy[useI18n().locale];
  const [radius, setRadius] = useState(8);
  return (
    <FileTool
      toolId={toolId}
      options={{ radius }}
      controls={
        <>
          <Slider label={c.radius} value={radius} min={1} max={50} display={(v) => `%${v}`} onChange={setRadius} />
          <p className="text-graphite text-sm">{c.note}</p>
        </>
      }
    />
  );
}
