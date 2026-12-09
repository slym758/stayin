"use client";

import { useState } from "react";
import { useI18n } from "@/i18n/client";
import { FileTool } from "@/components/tool/FileTool";
import { Choice, NumberField, Slider, TextField, Toggle } from "@/components/tool/controls";
import type { ToolUiProps } from "@/components/tool/types";
import type { Position } from "../_lib/place";
import mod, { type PageNumberOptions } from "./run";

const copy = {
  tr: { position: "Konum", template: "Biçim", hint: "{n} sayfa numarası, {total} toplam sayfa", size: "Yazı boyutu", start: "İlk numara", skip: "Kapak sayfasını numaralama", tl: "Üst sol", tc: "Üst orta", tr: "Üst sağ", bl: "Alt sol", bc: "Alt orta", br: "Alt sağ", presets: ["{n}", "{n} / {total}", "Sayfa {n}", "- {n} -"] },
  en: { position: "Position", template: "Format", hint: "{n} is the page number, {total} the page count", size: "Text size", start: "First number", skip: "Do not number the cover", tl: "Top left", tc: "Top centre", tr: "Top right", bl: "Bottom left", bc: "Bottom centre", br: "Bottom right", presets: ["{n}", "{n} / {total}", "Page {n} of {total}", "- {n} -"] },
};

const POS: [Position, "tl" | "tc" | "tr" | "bl" | "bc" | "br"][] = [["top-left", "tl"], ["top-center", "tc"], ["top-right", "tr"], ["bottom-left", "bl"], ["bottom-center", "bc"], ["bottom-right", "br"]];

export default function PageNumbers({ toolId }: ToolUiProps) {
  const c = copy[useI18n().locale];
  const [o, setO] = useState<PageNumberOptions>(mod.defaults);
  const set = <K extends keyof PageNumberOptions>(k: K) => (v: PageNumberOptions[K]) => setO((p) => ({ ...p, [k]: v }));
  return (
    <FileTool
      toolId={toolId}
      options={{ ...o }}
      controls={
        <>
          <Choice label={c.position} value={o.position} onChange={set("position")} options={POS.map(([v, k]) => ({ value: v, label: c[k] }))} />
          <Choice label={c.template} value={c.presets.includes(o.template) ? o.template : ""} onChange={set("template")} options={c.presets.map((p) => ({ value: p, label: p.replace("{n}", "3").replace("{total}", "12") }))} />
          <TextField label="" hint={c.hint} mono value={o.template} onChange={set("template")} />
          <Slider label={c.size} value={o.size} min={7} max={24} display={(v) => `${v} pt`} onChange={set("size")} />
          <NumberField label={c.start} value={o.start} min={1} onChange={set("start")} />
          <Toggle label={c.skip} checked={o.skipFirst} onChange={set("skipFirst")} />
        </>
      }
    />
  );
}
