"use client";

import { useState } from "react";
import { useI18n } from "@/i18n/client";
import { FileTool } from "@/components/tool/FileTool";
import { Choice, NumberField, Slider, TextField } from "@/components/tool/controls";
import type { ToolUiProps } from "@/components/tool/types";
import { batesLabel, type Stamp } from "../_lib/ops";
import mod, { type Opts } from "./run";

const copy = {
  tr: { prefix: "Ön ek", suffix: "Son ek", start: "Başlangıç numarası", digits: "Basamak", pos: "Konum", size: "Yazı boyutu", example: "Örnek", order: "Birden çok dosyada numara sırayla devam eder; sırayı oklarla ayarla.", bl: "Alt sol", bc: "Alt orta", br: "Alt sağ", tr: "Üst sağ" },
  en: { prefix: "Prefix", suffix: "Suffix", start: "Start number", digits: "Digits", pos: "Position", size: "Text size", example: "Example", order: "With several files numbering continues in order; set the order with the arrows.", bl: "Bottom left", bc: "Bottom centre", br: "Bottom right", tr: "Top right" },
};

export default function Ui({ toolId }: ToolUiProps) {
  const c = copy[useI18n().locale];
  const [o, setO] = useState<Opts>(mod.defaults);
  const set = <K extends keyof Opts>(k: K) => (v: Opts[K]) => setO((p) => ({ ...p, [k]: v }));
  const pos: [Stamp["position"], "bl" | "bc" | "br" | "tr"][] = [["bottom-left", "bl"], ["bottom-center", "bc"], ["bottom-right", "br"], ["top-right", "tr"]];
  return (
    <FileTool
      toolId={toolId}
      reorder
      options={{ ...o }}
      controls={
        <>
          <TextField label={c.prefix} mono value={o.prefix} onChange={set("prefix")} />
          <TextField label={c.suffix} mono value={o.suffix} onChange={set("suffix")} />
          <NumberField label={c.start} value={o.start} min={1} onChange={set("start")} />
          <Slider label={c.digits} value={o.digits} min={1} max={10} onChange={set("digits")} />
          <p className="text-graphite font-mono text-sm">{c.example}: {batesLabel(o.prefix, o.start, o.digits, o.suffix)}</p>
          <Choice label={c.pos} value={o.position} onChange={set("position")} options={pos.map(([v, k]) => ({ value: v, label: c[k] }))} />
          <Slider label={c.size} value={o.size} min={6} max={16} display={(v) => `${v} pt`} onChange={set("size")} />
          <p className="text-graphite text-sm">{c.order}</p>
        </>
      }
    />
  );
}
