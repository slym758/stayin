"use client";

import { useI18n } from "@/i18n/client";
import { Choice, ColorField, Slider, TextField, Toggle } from "@/components/tool/controls";
import { Button } from "@/components/ui/Button";
import { CssStudio } from "../_lib/CssStudio";
import { cssText, rgba, shade } from "../_lib/css";
import { useOpts } from "../_lib/useOpts";

type O = { label: string; bg: string; fg: string; px: number; py: number; radius: number; size: number; weight: number; border: number; borderColor: string; shadow: boolean; hover: number };
const copy = {
  tr: { label: "Yazı", sample: "Gönder", bg: "Arka plan", fg: "Yazı rengi", px: "Yatay dolgu", py: "Dikey dolgu", radius: "Köşe", size: "Yazı boyutu", weight: "Kalınlık", border: "Kenar", borderColor: "Kenar rengi", shadow: "Gölge", hover: "Üzerine gelince koyulaş", presets: "Hazır", solid: "Dolu", outline: "Çerçeve", pill: "Hap", ghost: "Sade" },
  en: { label: "Label", sample: "Submit", bg: "Background", fg: "Text colour", px: "Horizontal padding", py: "Vertical padding", radius: "Corners", size: "Font size", weight: "Weight", border: "Border", borderColor: "Border colour", shadow: "Shadow", hover: "Darken on hover", presets: "Presets", solid: "Solid", outline: "Outline", pill: "Pill", ghost: "Ghost" },
};
const PRESETS: Record<"solid" | "outline" | "pill" | "ghost", Partial<O>> = {
  solid: { bg: "#ff5b1f", fg: "#ffffff", radius: 10, border: 0, shadow: true },
  outline: { bg: "#ffffff", fg: "#1a1915", radius: 10, border: 2, borderColor: "#1a1915", shadow: false },
  pill: { bg: "#1a1915", fg: "#ffffff", radius: 999, border: 0, shadow: false, px: 28 },
  ghost: { bg: "#f3eee4", fg: "#1a1915", radius: 8, border: 0, shadow: false },
};

export default function CssButton() {
  const c = copy[useI18n().locale];
  const { o, setO, set } = useOpts<O>({ label: "", bg: "#ff5b1f", fg: "#ffffff", px: 24, py: 12, radius: 10, size: 16, weight: 600, border: 0, borderColor: "#1a1915", shadow: true, hover: 8 });
  const base = {
    display: "inline-flex", alignItems: "center", gap: "8px",
    padding: `${o.py}px ${o.px}px`, fontSize: `${o.size}px`, fontWeight: o.weight, lineHeight: 1.2,
    color: o.fg, background: o.bg, border: o.border ? `${o.border}px solid ${o.borderColor}` : "none",
    borderRadius: `${Math.min(o.radius, 999)}px`, cursor: "pointer",
    boxShadow: o.shadow ? `0 2px 6px ${rgba(o.bg, 0.35)}` : undefined, transition: "background 0.15s, transform 0.1s",
  };
  const hoverBg = shade(o.bg, -o.hover).toLowerCase();
  const code = `${cssText(base, ".button")}\n\n${cssText({ background: hoverBg }, ".button:hover")}\n\n${cssText({ transform: "translateY(1px)" }, ".button:active")}\n\n${cssText({ outline: `2px solid ${o.bg}`, outlineOffset: "2px" }, ".button:focus-visible")}`;
  return (
    <CssStudio
      code={code}
      controls={
        <>
          <div className="flex flex-wrap gap-1.5">{(Object.keys(PRESETS) as (keyof typeof PRESETS)[]).map((k) => <Button key={k} onClick={() => setO((p) => ({ ...p, ...PRESETS[k] }))}>{c[k]}</Button>)}</div>
          <TextField label={c.label} placeholder={c.sample} value={o.label} onChange={set("label")} />
          <ColorField label={c.bg} value={o.bg} onChange={set("bg")} />
          <ColorField label={c.fg} value={o.fg} onChange={set("fg")} />
          <Slider label={c.px} value={o.px} min={4} max={64} display={(v) => `${v}px`} onChange={set("px")} />
          <Slider label={c.py} value={o.py} min={2} max={32} display={(v) => `${v}px`} onChange={set("py")} />
          <Slider label={c.radius} value={Math.min(o.radius, 40)} min={0} max={40} display={(v) => `${v}px`} onChange={set("radius")} />
          <Slider label={c.size} value={o.size} min={10} max={32} display={(v) => `${v}px`} onChange={set("size")} />
          <Choice label={c.weight} value={o.weight} onChange={set("weight")} options={[400, 500, 600, 700, 800].map((v) => ({ value: v, label: String(v) }))} />
          <Slider label={c.border} value={o.border} min={0} max={6} display={(v) => `${v}px`} onChange={set("border")} />
          {o.border > 0 && <ColorField label={c.borderColor} value={o.borderColor} onChange={set("borderColor")} />}
          <Toggle label={c.shadow} checked={o.shadow} onChange={set("shadow")} />
          <Slider label={c.hover} value={o.hover} min={0} max={25} display={(v) => `${v}%`} onChange={set("hover")} />
        </>
      }
    >
      <style>{`.stayin-btn-preview:hover{background:${hoverBg} !important}.stayin-btn-preview:active{transform:translateY(1px)}`}</style>
      <button type="button" className="stayin-btn-preview" style={{ ...base, fontWeight: o.weight }}>{o.label || c.sample}</button>
    </CssStudio>
  );
}
