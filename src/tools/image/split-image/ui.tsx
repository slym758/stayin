"use client";

import { useState } from "react";
import { useI18n } from "@/i18n/client";
import { FileTool } from "@/components/tool/FileTool";
import { Choice, NumberField } from "@/components/tool/controls";
import type { ToolUiProps } from "@/components/tool/types";

const copy = {
  tr: { preset: "Hazır düzen", rows: "Satır", cols: "Sütun", custom: "Özel", grid: "3×3 profil ızgarası", carousel2: "2'li kaydırmalı gönderi", carousel3: "3'lü kaydırmalı gönderi", halves: "Üst / alt", note: "Parçalar satır satır, -r1c1 gibi adlarla çıkar; Instagram ızgarası için sondan başa doğru paylaş." },
  en: { preset: "Preset", rows: "Rows", cols: "Columns", custom: "Custom", grid: "3×3 profile grid", carousel2: "2-slide carousel", carousel3: "3-slide carousel", halves: "Top / bottom", note: "Pieces come out row by row, named like -r1c1; for an Instagram grid post them last to first." },
};
const PRESETS = { grid: [3, 3], carousel2: [1, 2], carousel3: [1, 3], halves: [2, 1] } as const;
type Preset = keyof typeof PRESETS | "custom";

export default function SplitImage({ toolId }: ToolUiProps) {
  const c = copy[useI18n().locale];
  const [rows, setRows] = useState(3);
  const [cols, setCols] = useState(3);
  const preset = ((Object.keys(PRESETS) as (keyof typeof PRESETS)[]).find((k) => PRESETS[k][0] === rows && PRESETS[k][1] === cols) ?? "custom") as Preset;
  return (
    <FileTool
      toolId={toolId}
      options={{ rows, cols }}
      controls={
        <>
          <Choice<Preset>
            label={c.preset}
            value={preset}
            onChange={(p) => p !== "custom" && ([setRows, setCols].forEach((f, i) => f(PRESETS[p][i])))}
            options={(["grid", "carousel2", "carousel3", "halves", "custom"] as const).map((v) => ({ value: v, label: c[v] }))}
          />
          <div className="grid grid-cols-2 gap-3">
            <NumberField label={c.rows} value={rows} min={1} max={20} onChange={setRows} />
            <NumberField label={c.cols} value={cols} min={1} max={20} onChange={setCols} />
          </div>
          <p className="text-graphite text-sm">{c.note}</p>
        </>
      }
    />
  );
}
