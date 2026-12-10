"use client";

import { useI18n } from "@/i18n/client";
import { Choice, NumberField, Slider, TextField } from "@/components/tool/controls";
import { CssStudio } from "../_lib/CssStudio";
import { fluidClamp, num } from "../_lib/css";
import { useOpts } from "../_lib/useOpts";

const copy = {
  tr: { min: "En küçük değer", max: "En büyük değer", vmin: "Küçük ekran genişliği", vmax: "Büyük ekran genişliği", root: "Kök yazı boyutu", unit: "Çıktı birimi", prop: "CSS özelliği", view: "Önizleme genişliği", at: "Bu genişlikte değer", sample: "Akışkan başlık" },
  en: { min: "Minimum value", max: "Maximum value", vmin: "Small screen width", vmax: "Large screen width", root: "Root font size", unit: "Output unit", prop: "CSS property", view: "Preview width", at: "Value at this width", sample: "Fluid heading" },
};

export default function ClampGenerator() {
  const c = copy[useI18n().locale];
  const { o, set } = useOpts({ min: 24, max: 56, vmin: 360, vmax: 1280, root: 16, unit: "rem" as "rem" | "px", prop: "font-size", view: 800 });
  const value = fluidClamp(o.min, o.max, o.vmin, o.vmax, o.root, o.unit);
  const slope = (o.max - o.min) / (o.vmax - o.vmin);
  const at = Math.min(Math.max(o.min, o.max), Math.max(Math.min(o.min, o.max), o.min + slope * (o.view - o.vmin)));
  return (
    <CssStudio
      stage={{ background: "#fdfaf3" }}
      code={`${o.prop || "font-size"}: ${value};`}
      controls={
        <>
          <NumberField label={c.min} unit="px" value={o.min} onChange={set("min")} />
          <NumberField label={c.max} unit="px" value={o.max} onChange={set("max")} />
          <NumberField label={c.vmin} unit="px" value={o.vmin} onChange={set("vmin")} />
          <NumberField label={c.vmax} unit="px" value={o.vmax} onChange={set("vmax")} />
          <NumberField label={c.root} unit="px" value={o.root} onChange={set("root")} />
          <Choice label={c.unit} value={o.unit} onChange={set("unit")} options={[{ value: "rem", label: "rem" }, { value: "px", label: "px" }]} />
          <TextField label={c.prop} mono value={o.prop} onChange={set("prop")} />
        </>
      }
    >
      <div className="w-full space-y-4">
        <Slider label={c.view} value={o.view} min={280} max={1600} display={(v) => `${v}px → ${c.at}: ${num(at, 1)}px`} onChange={set("view")} />
        <div className="mx-auto overflow-hidden border-[1.5px] border-dashed border-ink/40 p-4" style={{ width: `min(100%, ${o.view}px)` }}>
          <p className="font-display leading-tight font-black" style={{ fontSize: at }}>{c.sample}</p>
        </div>
      </div>
    </CssStudio>
  );
}
