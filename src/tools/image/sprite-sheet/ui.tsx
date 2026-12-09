"use client";

import { useState } from "react";
import { useI18n } from "@/i18n/client";
import { FileTool } from "@/components/tool/FileTool";
import { NumberField, Slider, TextField } from "@/components/tool/controls";
import type { ToolUiProps } from "@/components/tool/types";

const copy = {
  tr: { cols: "Sütun sayısı", padding: "Boşluk", prefix: "CSS sınıf öneki", hint: "Örnek: .icon-kedi" },
  en: { cols: "Columns", padding: "Padding", prefix: "CSS class prefix", hint: "Example: .icon-cat" },
};

export default function SpriteSheet({ toolId }: ToolUiProps) {
  const c = copy[useI18n().locale];
  const [cols, setCols] = useState(8);
  const [padding, setPadding] = useState(0);
  const [prefix, setPrefix] = useState("icon");
  return (
    <FileTool
      toolId={toolId}
      reorder
      options={{ cols, padding, prefix }}
      controls={
        <>
          <NumberField label={c.cols} value={cols} min={1} max={32} onChange={setCols} />
          <Slider label={c.padding} value={padding} min={0} max={32} display={(v) => `${v} px`} onChange={setPadding} />
          <TextField label={c.prefix} hint={c.hint} mono value={prefix} onChange={setPrefix} />
        </>
      }
    />
  );
}
