"use client";

import { useI18n } from "@/i18n/client";
import { Choice, ColorField, Slider, Toggle } from "@/components/tool/controls";
import { CssStudio } from "../_lib/CssStudio";
import { useOpts } from "../_lib/useOpts";

const copy = {
  tr: { linked: "Bütün köşeler aynı", all: "Köşe yarıçapı", tl: "Sol üst", tr: "Sağ üst", br: "Sağ alt", bl: "Sol alt", unit: "Birim", color: "Renk", shape: "Şekil", square: "Kare", wide: "Geniş", tall: "Uzun" },
  en: { linked: "All corners the same", all: "Corner radius", tl: "Top left", tr: "Top right", br: "Bottom right", bl: "Bottom left", unit: "Unit", color: "Colour", shape: "Shape", square: "Square", wide: "Wide", tall: "Tall" },
};
const SIZE = { square: [220, 220], wide: [320, 180], tall: [180, 300] } as const;

export default function BorderRadius() {
  const c = copy[useI18n().locale];
  const { o, set } = useOpts({ linked: true, all: 24, tl: 24, tr: 24, br: 24, bl: 24, unit: "px" as "px" | "%", color: "#ff8a5b", shape: "square" as keyof typeof SIZE });
  const max = o.unit === "%" ? 50 : 160;
  const u = (v: number) => (v ? `${v}${o.unit}` : "0");
  const value = o.linked ? u(o.all) : [o.tl, o.tr, o.br, o.bl].every((v) => v === o.tl) ? u(o.tl) : `${u(o.tl)} ${u(o.tr)} ${u(o.br)} ${u(o.bl)}`;
  const [w, h] = SIZE[o.shape];
  return (
    <CssStudio
      code={`border-radius: ${value};`}
      controls={
        <>
          <Choice label={c.unit} value={o.unit} onChange={set("unit")} options={[{ value: "px", label: "px" }, { value: "%", label: "%" }]} />
          <Toggle label={c.linked} checked={o.linked} onChange={set("linked")} />
          {o.linked ? (
            <Slider label={c.all} value={Math.min(o.all, max)} min={0} max={max} display={(v) => u(v)} onChange={set("all")} />
          ) : (
            (["tl", "tr", "br", "bl"] as const).map((k) => <Slider key={k} label={c[k]} value={Math.min(o[k], max)} min={0} max={max} display={(v) => u(v)} onChange={set(k)} />)
          )}
          <Choice label={c.shape} value={o.shape} onChange={set("shape")} options={(Object.keys(SIZE) as (keyof typeof SIZE)[]).map((k) => ({ value: k, label: c[k] }))} />
          <ColorField label={c.color} value={o.color} onChange={set("color")} />
        </>
      }
    >
      <div className="border-[1.5px] border-ink" style={{ width: w, height: h, background: o.color, borderRadius: value }} />
    </CssStudio>
  );
}
