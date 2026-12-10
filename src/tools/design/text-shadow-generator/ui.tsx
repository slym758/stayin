"use client";

import { useI18n } from "@/i18n/client";
import { ColorField, Slider, TextField } from "@/components/tool/controls";
import { Button } from "@/components/ui/Button";
import { CssStudio } from "../_lib/CssStudio";
import { cssText, rgba } from "../_lib/css";
import { useOpts } from "../_lib/useOpts";

const copy = {
  tr: { text: "Metin", x: "Yatay", y: "Dikey", blur: "Bulanıklık", color: "Gölge rengi", opacity: "Opaklık", fg: "Yazı rengi", bg: "Arka plan", size: "Yazı boyutu", presets: "Hazır", sample: "Gölgeli başlık", soft: "Yumuşak", neon: "Neon", retro: "Retro", outline: "Kontur", lifted: "Kabartma" },
  en: { text: "Text", x: "Horizontal", y: "Vertical", blur: "Blur", color: "Shadow colour", opacity: "Opacity", fg: "Text colour", bg: "Background", size: "Font size", presets: "Presets", sample: "Shadowed heading", soft: "Soft", neon: "Neon", retro: "Retro", outline: "Outline", lifted: "Lifted" },
};

type O = { text: string; x: number; y: number; blur: number; color: string; opacity: number; fg: string; bg: string; size: number; extra: string };
const PRESETS: Record<"soft" | "neon" | "retro" | "outline" | "lifted", Partial<O>> = {
  soft: { x: 0, y: 2, blur: 8, color: "#1a1915", opacity: 0.25, fg: "#1a1915", bg: "#f3eee4", extra: "" },
  neon: { x: 0, y: 0, blur: 12, color: "#ff5b1f", opacity: 1, fg: "#fff4ec", bg: "#1a1915", extra: "0 0 4px #fff, 0 0 32px #ff5b1f" },
  retro: { x: 4, y: 4, blur: 0, color: "#ff5b1f", opacity: 1, fg: "#1a1915", bg: "#f2dc96", extra: "8px 8px 0 #1a1915" },
  outline: { x: 0, y: 0, blur: 0, color: "#1a1915", opacity: 1, fg: "#ffffff", bg: "#c7bff3", extra: "-2px -2px 0 #1a1915, 2px -2px 0 #1a1915, -2px 2px 0 #1a1915, 2px 2px 0 #1a1915" },
  lifted: { x: 0, y: 1, blur: 0, color: "#ffffff", opacity: 0.8, fg: "#6b6458", bg: "#d9d2c4", extra: "0 -1px 0 rgba(0, 0, 0, 0.25)" },
};

export default function TextShadow() {
  const c = copy[useI18n().locale];
  const { o, setO, set } = useOpts<O>({ text: "", x: 0, y: 2, blur: 8, color: "#1a1915", opacity: 0.25, fg: "#1a1915", bg: "#f3eee4", size: 64, extra: "" });
  const shadow = [`${o.x}px ${o.y}px ${o.blur}px ${rgba(o.color, o.opacity)}`, o.extra].filter(Boolean).join(", ");
  return (
    <CssStudio
      stage={{ background: o.bg }}
      code={cssText({ color: o.fg, textShadow: shadow })}
      controls={
        <>
          <div className="flex flex-wrap gap-1.5">
            {(Object.keys(PRESETS) as (keyof typeof PRESETS)[]).map((k) => <Button key={k} onClick={() => setO((p) => ({ ...p, ...PRESETS[k] }))}>{c[k]}</Button>)}
          </div>
          <TextField label={c.text} placeholder={c.sample} value={o.text} onChange={set("text")} />
          <Slider label={c.x} value={o.x} min={-30} max={30} display={(v) => `${v}px`} onChange={set("x")} />
          <Slider label={c.y} value={o.y} min={-30} max={30} display={(v) => `${v}px`} onChange={set("y")} />
          <Slider label={c.blur} value={o.blur} min={0} max={60} display={(v) => `${v}px`} onChange={set("blur")} />
          <ColorField label={c.color} value={o.color} onChange={set("color")} />
          <Slider label={c.opacity} value={o.opacity} min={0} max={1} step={0.01} display={(v) => `${Math.round(v * 100)}%`} onChange={set("opacity")} />
          <ColorField label={c.fg} value={o.fg} onChange={set("fg")} />
          <ColorField label={c.bg} value={o.bg} onChange={set("bg")} />
          <Slider label={c.size} value={o.size} min={16} max={140} display={(v) => `${v}px`} onChange={set("size")} />
        </>
      }
    >
      <p className="font-display text-center leading-tight font-black break-words" style={{ fontSize: o.size, color: o.fg, textShadow: shadow }}>{o.text || c.sample}</p>
    </CssStudio>
  );
}
