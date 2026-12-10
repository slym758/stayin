"use client";

import { useI18n } from "@/i18n/client";
import { ColorField, Slider } from "@/components/tool/controls";
import { CssStudio } from "../_lib/CssStudio";
import { cssText, rgba } from "../_lib/css";
import { useOpts } from "../_lib/useOpts";

const copy = {
  tr: { blur: "Bulanıklık", opacity: "Saydamlık", color: "Cam rengi", border: "Kenar parlaklığı", saturate: "Doygunluk", radius: "Köşe", title: "Cam kart", body: "Arkasındaki renkler bulanık görünür." },
  en: { blur: "Blur", opacity: "Transparency", color: "Glass colour", border: "Edge highlight", saturate: "Saturation", radius: "Corners", title: "Glass card", body: "The colours behind it show through, blurred." },
};

export default function Glass() {
  const c = copy[useI18n().locale];
  const { o, set } = useOpts({ blur: 14, opacity: 0.25, color: "#ffffff", border: 0.4, saturate: 160, radius: 20 });
  const decl = {
    background: rgba(o.color, o.opacity),
    backdropFilter: `blur(${o.blur}px) saturate(${o.saturate}%)`,
    WebkitBackdropFilter: `blur(${o.blur}px) saturate(${o.saturate}%)`,
    border: `1px solid ${rgba(o.color, o.border)}`,
    borderRadius: `${o.radius}px`,
    boxShadow: "0 8px 32px rgba(0, 0, 0, 0.12)",
  };
  return (
    <CssStudio
      stage={{ background: "radial-gradient(circle at 20% 25%, #ff8a5b 0 18%, transparent 19%), radial-gradient(circle at 80% 70%, #7fd6e8 0 22%, transparent 23%), radial-gradient(circle at 65% 20%, #c7bff3 0 12%, transparent 13%), linear-gradient(135deg, #f3b3c5, #b4d5f3)" }}
      code={cssText(decl)}
      controls={
        <>
          <Slider label={c.blur} value={o.blur} min={0} max={40} display={(v) => `${v}px`} onChange={set("blur")} />
          <Slider label={c.opacity} value={o.opacity} min={0} max={1} step={0.01} display={(v) => `${Math.round(v * 100)}%`} onChange={set("opacity")} />
          <ColorField label={c.color} value={o.color} onChange={set("color")} />
          <Slider label={c.border} value={o.border} min={0} max={1} step={0.01} display={(v) => `${Math.round(v * 100)}%`} onChange={set("border")} />
          <Slider label={c.saturate} value={o.saturate} min={100} max={250} display={(v) => `${v}%`} onChange={set("saturate")} />
          <Slider label={c.radius} value={o.radius} min={0} max={48} display={(v) => `${v}px`} onChange={set("radius")} />
        </>
      }
    >
      <div className="w-72 p-6" style={{ background: decl.background, backdropFilter: decl.backdropFilter, WebkitBackdropFilter: decl.backdropFilter, border: decl.border, borderRadius: o.radius, boxShadow: decl.boxShadow }}>
        <p className="font-display text-xl font-bold">{c.title}</p>
        <p className="mt-2 text-sm">{c.body}</p>
      </div>
    </CssStudio>
  );
}
