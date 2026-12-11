"use client";

import { useI18n } from "@/i18n/client";
import { ColorField, Slider, TextField, Toggle } from "@/components/tool/controls";
import { CssStudio } from "../_lib/CssStudio";
import { useOpts } from "../_lib/useOpts";

const copy = {
  tr: { text: "Yazı", from: "Başlangıç rengi", via: "Orta renk", useVia: "Üç renk kullan", to: "Bitiş rengi", angle: "Açı", size: "Yazı boyutu", sample: "Merhaba dünya" },
  en: { text: "Text", from: "Start colour", via: "Middle colour", useVia: "Use three colours", to: "End colour", angle: "Angle", size: "Font size", sample: "Hello world" },
};

export default function GradientText() {
  const { locale } = useI18n();
  const c = copy[locale];
  const { o, set } = useOpts({ text: "", from: "#ff5b1f", via: "#f7b500", useVia: true, to: "#7a3cff", angle: 90, size: 64 });
  const stops = o.useVia ? `${o.from}, ${o.via}, ${o.to}` : `${o.from}, ${o.to}`;
  const bg = `linear-gradient(${o.angle}deg, ${stops})`;
  const code = `.gradient-text {\n  background: ${bg};\n  -webkit-background-clip: text;\n  background-clip: text;\n  color: transparent;\n}`;
  return (
    <CssStudio code={code} controls={<>
      <TextField label={c.text} value={o.text} placeholder={c.sample} onChange={set("text")} />
      <ColorField label={c.from} value={o.from} onChange={set("from")} />
      <Toggle label={c.useVia} checked={o.useVia} onChange={set("useVia")} />
      {o.useVia && <ColorField label={c.via} value={o.via} onChange={set("via")} />}
      <ColorField label={c.to} value={o.to} onChange={set("to")} />
      <Slider label={c.angle} value={o.angle} min={0} max={360} display={(v) => `${v}°`} onChange={set("angle")} />
      <Slider label={c.size} value={o.size} min={16} max={120} display={(v) => `${v}px`} onChange={set("size")} />
    </>}>
      <p className="font-display text-center leading-tight font-bold" style={{ fontSize: o.size, background: bg, WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent" }}>{o.text || c.sample}</p>
    </CssStudio>
  );
}
