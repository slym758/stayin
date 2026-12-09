"use client";

import { useState } from "react";
import { useI18n } from "@/i18n/client";
import { FileTool } from "@/components/tool/FileTool";
import { ColorField, NumberField, Slider, Toggle } from "@/components/tool/controls";
import type { ToolUiProps } from "@/components/tool/types";

const copy = {
  tr: { cols: "Sütun sayısı", cell: "Hücre boyutu", gap: "Aralık", bg: "Arka plan", captions: "Dosya adlarını yaz" },
  en: { cols: "Columns", cell: "Cell size", gap: "Gap", bg: "Background", captions: "Show file names" },
};

export default function ContactSheet({ toolId }: ToolUiProps) {
  const c = copy[useI18n().locale];
  const [cols, setCols] = useState(4);
  const [cell, setCell] = useState(360);
  const [gap, setGap] = useState(16);
  const [background, setBackground] = useState("#ffffff");
  const [captions, setCaptions] = useState(true);
  return (
    <FileTool
      toolId={toolId}
      reorder
      options={{ cols, cell, gap, background, captions }}
      controls={
        <>
          <NumberField label={c.cols} value={cols} min={1} max={12} onChange={setCols} />
          <Slider label={c.cell} value={cell} min={120} max={800} step={20} display={(v) => `${v} px`} onChange={setCell} />
          <Slider label={c.gap} value={gap} min={0} max={60} display={(v) => `${v} px`} onChange={setGap} />
          <ColorField label={c.bg} value={background} onChange={setBackground} />
          <Toggle label={c.captions} checked={captions} onChange={setCaptions} />
        </>
      }
    />
  );
}
