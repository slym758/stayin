"use client";

import { useI18n } from "@/i18n/client";
import { ColorField, Slider } from "@/components/tool/controls";
import { CssStudio } from "../_lib/CssStudio";
import { cssText } from "../_lib/css";
import { useOpts } from "../_lib/useOpts";

const copy = {
  tr: { bg: "Kart rengi", border: "Kenar kalınlığı", ink: "Kenar ve gölge rengi", x: "Gölge yatay", y: "Gölge dikey", radius: "Köşe", stage: "Arka plan", title: "Kalın ve net", body: "Sert gölge, kalın kenar, düz renk.", button: "Hemen başla" },
  en: { bg: "Card colour", border: "Border width", ink: "Border and shadow colour", x: "Shadow horizontal", y: "Shadow vertical", radius: "Corners", stage: "Background", title: "Bold and blunt", body: "Hard shadow, thick border, flat colour.", button: "Get started" },
};

export default function NeoBrutalism() {
  const c = copy[useI18n().locale];
  const { o, set } = useOpts({ bg: "#f2dc96", border: 3, ink: "#1a1915", x: 6, y: 6, radius: 8, stage: "#fdfaf3" });
  const decl = { background: o.bg, border: `${o.border}px solid ${o.ink}`, borderRadius: `${o.radius}px`, boxShadow: `${o.x}px ${o.y}px 0 ${o.ink}` };
  const hover = { transform: `translate(${Math.round(o.x / 2)}px, ${Math.round(o.y / 2)}px)`, boxShadow: `${Math.round(o.x / 2)}px ${Math.round(o.y / 2)}px 0 ${o.ink}` };
  return (
    <CssStudio
      stage={{ background: o.stage }}
      code={`${cssText({ ...decl, transition: "transform 0.1s, box-shadow 0.1s" }, ".card")}\n\n${cssText(hover, ".card:active")}`}
      controls={
        <>
          <ColorField label={c.bg} value={o.bg} onChange={set("bg")} />
          <ColorField label={c.ink} value={o.ink} onChange={set("ink")} />
          <Slider label={c.border} value={o.border} min={1} max={8} display={(v) => `${v}px`} onChange={set("border")} />
          <Slider label={c.x} value={o.x} min={-16} max={16} display={(v) => `${v}px`} onChange={set("x")} />
          <Slider label={c.y} value={o.y} min={-16} max={16} display={(v) => `${v}px`} onChange={set("y")} />
          <Slider label={c.radius} value={o.radius} min={0} max={32} display={(v) => `${v}px`} onChange={set("radius")} />
          <ColorField label={c.stage} value={o.stage} onChange={set("stage")} />
        </>
      }
    >
      <div className="w-72 p-6" style={{ ...decl, color: o.ink }}>
        <p className="font-display text-2xl font-black">{c.title}</p>
        <p className="mt-2 text-sm">{c.body}</p>
        <button type="button" className="mt-4 px-4 py-2 font-bold transition-transform active:translate-x-[3px] active:translate-y-[3px]" style={{ background: "#ffffff", border: `${o.border}px solid ${o.ink}`, borderRadius: o.radius, boxShadow: `${Math.round(o.x / 2)}px ${Math.round(o.y / 2)}px 0 ${o.ink}` }}>{c.button}</button>
      </div>
    </CssStudio>
  );
}
