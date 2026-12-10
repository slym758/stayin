"use client";

import { useI18n } from "@/i18n/client";
import { Choice, ColorField, Slider } from "@/components/tool/controls";
import { CssStudio } from "../_lib/CssStudio";
import { cssText, shade } from "../_lib/css";
import { useOpts } from "../_lib/useOpts";

type Shape = "flat" | "concave" | "convex" | "pressed";
const copy = {
  tr: { color: "Renk", size: "Boyut", radius: "Köşe", distance: "Mesafe", intensity: "Yoğunluk", blur: "Bulanıklık", shape: "Biçim", flat: "Düz", concave: "Çukur", convex: "Tümsek", pressed: "Basılı" },
  en: { color: "Colour", size: "Size", radius: "Corners", distance: "Distance", intensity: "Intensity", blur: "Blur", shape: "Shape", flat: "Flat", concave: "Concave", convex: "Convex", pressed: "Pressed" },
};

export default function Neumorphism() {
  const c = copy[useI18n().locale];
  const { o, set } = useOpts({ color: "#e0e5ec", size: 200, radius: 40, distance: 18, intensity: 12, blur: 36, shape: "flat" as Shape });
  const dark = shade(o.color, -o.intensity).toLowerCase(), light = shade(o.color, o.intensity).toLowerCase();
  const d = o.distance;
  const inset = o.shape === "pressed" ? "inset " : "";
  const shadow = `${inset}${d}px ${d}px ${o.blur}px ${dark}, ${inset}-${d}px -${d}px ${o.blur}px ${light}`;
  const background = o.shape === "concave" ? `linear-gradient(145deg, ${shade(o.color, -5).toLowerCase()}, ${shade(o.color, 5).toLowerCase()})` : o.shape === "convex" ? `linear-gradient(145deg, ${shade(o.color, 5).toLowerCase()}, ${shade(o.color, -5).toLowerCase()})` : o.color;
  return (
    <CssStudio
      stage={{ background: o.color }}
      code={cssText({ borderRadius: `${o.radius}px`, background, boxShadow: shadow })}
      controls={
        <>
          <ColorField label={c.color} value={o.color} onChange={set("color")} />
          <Choice<Shape> label={c.shape} value={o.shape} onChange={set("shape")} options={(["flat", "concave", "convex", "pressed"] as const).map((v) => ({ value: v, label: c[v] }))} />
          <Slider label={c.size} value={o.size} min={80} max={300} display={(v) => `${v}px`} onChange={set("size")} />
          <Slider label={c.radius} value={o.radius} min={0} max={150} display={(v) => `${v}px`} onChange={set("radius")} />
          <Slider label={c.distance} value={o.distance} min={2} max={50} display={(v) => `${v}px`} onChange={set("distance")} />
          <Slider label={c.blur} value={o.blur} min={0} max={100} display={(v) => `${v}px`} onChange={set("blur")} />
          <Slider label={c.intensity} value={o.intensity} min={2} max={30} display={(v) => `${v}%`} onChange={set("intensity")} />
        </>
      }
    >
      <div style={{ width: o.size, height: o.size, borderRadius: o.radius, background, boxShadow: shadow }} />
    </CssStudio>
  );
}
