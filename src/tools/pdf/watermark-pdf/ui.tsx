"use client";

import { useState } from "react";
import { useI18n } from "@/i18n/client";
import { FileTool } from "@/components/tool/FileTool";
import { Choice, Slider, TextField, Toggle } from "@/components/tool/controls";
import type { ToolUiProps } from "@/components/tool/types";
import mod, { type WatermarkOptions } from "./run";

const copy = {
  tr: { text: "Yazı", presets: ["GİZLİ", "TASLAK", "KOPYA", "ÖRNEKTİR"], color: "Renk", opacity: "Saydamlık", angle: "Açı", size: "Boyut", tiled: "Sayfayı tekrarlayarak kapla", red: "Kırmızı", grey: "Gri", blue: "Mavi" },
  en: { text: "Text", presets: ["CONFIDENTIAL", "DRAFT", "COPY", "SAMPLE"], color: "Color", opacity: "Opacity", angle: "Angle", size: "Size", tiled: "Repeat across the page", red: "Red", grey: "Grey", blue: "Blue" },
};

export default function WatermarkPdf({ toolId }: ToolUiProps) {
  const c = copy[useI18n().locale];
  const [o, setO] = useState<WatermarkOptions>({ ...mod.defaults, text: c.presets[0] });
  const set = <K extends keyof WatermarkOptions>(k: K) => (v: WatermarkOptions[K]) => setO((p) => ({ ...p, [k]: v }));
  return (
    <FileTool
      toolId={toolId}
      options={{ ...o }}
      controls={
        <>
          <TextField label={c.text} value={o.text} onChange={set("text")} />
          <div className="flex flex-wrap gap-1.5">
            {c.presets.map((p) => (
              <button key={p} type="button" aria-pressed={o.text === p} onClick={() => set("text")(p)} className="aria-pressed:bg-ink aria-pressed:text-[var(--paper-solid)] hover:bg-hover min-h-8 rounded-full border-[1.5px] border-ink px-3 text-xs font-semibold">{p}</button>
            ))}
          </div>
          <Choice label={c.color} value={o.color} onChange={set("color")} options={[{ value: "#b3261e", label: c.red }, { value: "#6b6760", label: c.grey }, { value: "#1f4fb3", label: c.blue }]} />
          <Slider label={c.opacity} value={Math.round(o.opacity * 100)} min={5} max={80} display={(v) => `%${v}`} onChange={(v) => set("opacity")(v / 100)} />
          <Slider label={c.angle} value={o.angle} min={-90} max={90} step={5} display={(v) => `${v}°`} onChange={set("angle")} />
          <Slider label={c.size} value={Math.round(o.scale * 100)} min={3} max={20} display={(v) => `${v}`} onChange={(v) => set("scale")(v / 100)} />
          <Toggle label={c.tiled} checked={o.tiled} onChange={set("tiled")} />
        </>
      }
    />
  );
}
