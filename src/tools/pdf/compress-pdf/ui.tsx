"use client";

import { useState } from "react";
import { useI18n } from "@/i18n/client";
import { FileTool } from "@/components/tool/FileTool";
import { Choice } from "@/components/tool/controls";
import type { ToolUiProps } from "@/components/tool/types";
import mod, { type Mode } from "./run";

const copy = {
  tr: { mode: "Mod", strong: "Güçlü", lossless: "Kayıpsız", level: "Seviye", small: "En küçük", balanced: "Dengeli", sharp: "Net", strongNote: "Sayfalar resme çevrilir: metin seçilemez ve aranamaz hale gelir. Taranmış belgeler için idealdir.", losslessNote: "Metin ve kalite aynen kalır; küçülme genelde az olur." },
  en: { mode: "Mode", strong: "Strong", lossless: "Lossless", level: "Level", small: "Smallest", balanced: "Balanced", sharp: "Sharp", strongNote: "Pages become images: text can no longer be selected or searched. Ideal for scanned documents.", losslessNote: "Text and quality stay exactly the same; the saving is usually small." },
};

const LEVELS = { small: { dpi: 85, quality: 0.5 }, balanced: { dpi: 110, quality: 0.6 }, sharp: { dpi: 150, quality: 0.72 } } as const;

export default function CompressPdf({ toolId }: ToolUiProps) {
  const c = copy[useI18n().locale];
  const [mode, setMode] = useState<Mode>(mod.defaults.mode);
  const [level, setLevel] = useState<keyof typeof LEVELS>("balanced");
  return (
    <FileTool
      toolId={toolId}
      compareSizes
      options={{ mode, ...LEVELS[level] }}
      controls={
        <>
          <Choice label={c.mode} value={mode} onChange={setMode} options={[{ value: "strong", label: c.strong }, { value: "lossless", label: c.lossless }]} />
          {mode === "strong" && <Choice label={c.level} value={level} onChange={setLevel} options={(["small", "balanced", "sharp"] as const).map((v) => ({ value: v, label: c[v] }))} />}
          <p className="text-graphite text-sm">{mode === "strong" ? c.strongNote : c.losslessNote}</p>
        </>
      }
    />
  );
}
