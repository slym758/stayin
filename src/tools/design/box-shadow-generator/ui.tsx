"use client";

import { useState } from "react";
import { useI18n } from "@/i18n/client";
import { ColorField, Slider, Toggle } from "@/components/tool/controls";
import { Button } from "@/components/ui/Button";
import { CssStudio } from "../_lib/CssStudio";
import { cssText, rgba } from "../_lib/css";

interface Layer { x: number; y: number; blur: number; spread: number; color: string; opacity: number; inset: boolean }
const copy = {
  tr: { layer: "Katman", x: "Yatay", y: "Dikey", blur: "Bulanıklık", spread: "Yayılma", color: "Gölge rengi", opacity: "Opaklık", inset: "İç gölge", add: "Katman ekle", remove: "Katmanı sil", box: "Kutu rengi", bg: "Arka plan", radius: "Köşe", presets: "Hazır", soft: "Yumuşak", float: "Havada", sharp: "Keskin", deep: "Derin" },
  en: { layer: "Layer", x: "Horizontal", y: "Vertical", blur: "Blur", spread: "Spread", color: "Shadow colour", opacity: "Opacity", inset: "Inset", add: "Add layer", remove: "Remove layer", box: "Box colour", bg: "Background", radius: "Corners", presets: "Presets", soft: "Soft", float: "Floating", sharp: "Sharp", deep: "Deep" },
};
const L = (x: number, y: number, blur: number, spread: number, opacity: number, color = "#1a1915"): Layer => ({ x, y, blur, spread, color, opacity, inset: false });
const PRESETS: Record<"soft" | "float" | "sharp" | "deep", Layer[]> = {
  soft: [L(0, 1, 3, 0, 0.08), L(0, 4, 12, 0, 0.08)],
  float: [L(0, 10, 30, -6, 0.18), L(0, 4, 8, -2, 0.08)],
  sharp: [L(6, 6, 0, 0, 1)],
  deep: [L(0, 2, 4, 0, 0.06), L(0, 8, 16, 0, 0.08), L(0, 24, 48, -8, 0.2)],
};

export const shadowCss = (ls: Layer[]) => ls.map((l) => `${l.inset ? "inset " : ""}${l.x}px ${l.y}px ${l.blur}px ${l.spread}px ${rgba(l.color, l.opacity)}`).join(",\n    ");

export default function BoxShadow() {
  const c = copy[useI18n().locale];
  const [layers, setLayers] = useState<Layer[]>(PRESETS.float);
  const [active, setActive] = useState(0);
  const [box, setBox] = useState("#ffffff");
  const [bg, setBg] = useState("#f3eee4");
  const [radius, setRadius] = useState(16);
  const cur = layers[Math.min(active, layers.length - 1)];
  const upd = <K extends keyof Layer>(k: K) => (v: Layer[K]) => setLayers((p) => p.map((l, i) => (i === active ? { ...l, [k]: v } : l)));
  const shadow = shadowCss(layers);
  return (
    <CssStudio
      stage={{ background: bg }}
      code={cssText({ boxShadow: shadow, borderRadius: `${radius}px` })}
      controls={
        <>
          <div className="flex flex-wrap gap-1.5">
            {(Object.keys(PRESETS) as (keyof typeof PRESETS)[]).map((k) => <Button key={k} onClick={() => { setLayers(PRESETS[k]); setActive(0); }}>{c[k]}</Button>)}
          </div>
          <div className="flex flex-wrap gap-1.5">
            {layers.map((_, i) => (
              <button key={i} type="button" aria-pressed={i === active} onClick={() => setActive(i)} className="aria-pressed:bg-ink aria-pressed:text-[var(--paper-solid)] min-h-9 rounded-full border-[1.5px] border-ink px-3 text-sm">{c.layer} {i + 1}</button>
            ))}
          </div>
          <Slider label={c.x} value={cur.x} min={-60} max={60} display={(v) => `${v}px`} onChange={upd("x")} />
          <Slider label={c.y} value={cur.y} min={-60} max={60} display={(v) => `${v}px`} onChange={upd("y")} />
          <Slider label={c.blur} value={cur.blur} min={0} max={100} display={(v) => `${v}px`} onChange={upd("blur")} />
          <Slider label={c.spread} value={cur.spread} min={-40} max={40} display={(v) => `${v}px`} onChange={upd("spread")} />
          <ColorField label={c.color} value={cur.color} onChange={upd("color")} />
          <Slider label={c.opacity} value={cur.opacity} min={0} max={1} step={0.01} display={(v) => `${Math.round(v * 100)}%`} onChange={upd("opacity")} />
          <Toggle label={c.inset} checked={cur.inset} onChange={upd("inset")} />
          <div className="grid grid-cols-2 gap-2">
            <Button disabled={layers.length >= 6} onClick={() => { setLayers((p) => [...p, { ...cur }]); setActive(layers.length); }}>{c.add}</Button>
            <Button disabled={layers.length <= 1} onClick={() => { setLayers((p) => p.filter((_, i) => i !== active)); setActive(0); }}>{c.remove}</Button>
          </div>
          <ColorField label={c.box} value={box} onChange={setBox} />
          <ColorField label={c.bg} value={bg} onChange={setBg} />
          <Slider label={c.radius} value={radius} min={0} max={100} display={(v) => `${v}px`} onChange={setRadius} />
        </>
      }
    >
      <div className="size-48" style={{ background: box, borderRadius: radius, boxShadow: shadow.replace(/\n\s+/g, " ") }} />
    </CssStudio>
  );
}
