"use client";

import { useState } from "react";
import { useI18n } from "@/i18n/client";
import { FileTool } from "@/components/tool/FileTool";
import { Slider, Toggle } from "@/components/tool/controls";
import type { ToolUiProps } from "@/components/tool/types";
import { FontChoice, TextArea } from "../_lib/TextControls";
import type { FontKey } from "../_lib/text";

const copy = {
  tr: { top: "Üst yazı", bottom: "Alt yazı", size: "Yazı boyutu", upper: "BÜYÜK HARF", topSample: "Pazartesi sabahı", bottomSample: "Kahve henüz etki etmedi" },
  en: { top: "Top text", bottom: "Bottom text", size: "Text size", upper: "UPPER CASE", topSample: "Monday morning", bottomSample: "The coffee hasn't kicked in" },
};

export default function MemeGenerator({ toolId }: ToolUiProps) {
  const c = copy[useI18n().locale];
  const [top, setTop] = useState(c.topSample);
  const [bottom, setBottom] = useState(c.bottomSample);
  const [size, setSize] = useState(9);
  const [upper, setUpper] = useState(true);
  const [font, setFont] = useState<FontKey>("impact");
  return (
    <FileTool
      toolId={toolId}
      options={{ top, bottom, size, upper, font }}
      controls={
        <>
          <TextArea label={c.top} value={top} onChange={setTop} rows={2} />
          <TextArea label={c.bottom} value={bottom} onChange={setBottom} rows={2} />
          <Slider label={c.size} value={size} min={3} max={16} step={0.5} display={(v) => `%${v}`} onChange={setSize} />
          <Toggle label={c.upper} checked={upper} onChange={setUpper} />
          <FontChoice value={font} onChange={setFont} />
        </>
      }
    />
  );
}
