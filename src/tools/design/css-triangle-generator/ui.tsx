"use client";

import { useI18n } from "@/i18n/client";
import { Choice, ColorField, Slider } from "@/components/tool/controls";
import { CssStudio } from "../_lib/CssStudio";
import { useOpts } from "../_lib/useOpts";

type Dir = "up" | "down" | "left" | "right" | "up-left" | "up-right" | "down-left" | "down-right";
const copy = {
  tr: { dir: "Yön", w: "Genişlik", h: "Yükseklik", color: "Renk", up: "Yukarı", down: "Aşağı", left: "Sol", right: "Sağ", "up-left": "Sol üst", "up-right": "Sağ üst", "down-left": "Sol alt", "down-right": "Sağ alt" },
  en: { dir: "Direction", w: "Width", h: "Height", color: "Colour", up: "Up", down: "Down", left: "Left", right: "Right", "up-left": "Top left", "up-right": "Top right", "down-left": "Bottom left", "down-right": "Bottom right" },
};

/** Classic border trick: returns the border declarations for a triangle. */
export function triangle(dir: Dir, w: number, h: number, color: string): Record<string, string> {
  const t = "transparent", hw = Math.round(w / 2), hh = Math.round(h / 2);
  switch (dir) {
    case "up": return { "border-left": `${hw}px solid ${t}`, "border-right": `${hw}px solid ${t}`, "border-bottom": `${h}px solid ${color}` };
    case "down": return { "border-left": `${hw}px solid ${t}`, "border-right": `${hw}px solid ${t}`, "border-top": `${h}px solid ${color}` };
    case "left": return { "border-top": `${hh}px solid ${t}`, "border-bottom": `${hh}px solid ${t}`, "border-right": `${w}px solid ${color}` };
    case "right": return { "border-top": `${hh}px solid ${t}`, "border-bottom": `${hh}px solid ${t}`, "border-left": `${w}px solid ${color}` };
    case "up-left": return { "border-top": `${h}px solid ${color}`, "border-right": `${w}px solid ${t}` };
    case "up-right": return { "border-top": `${h}px solid ${color}`, "border-left": `${w}px solid ${t}` };
    case "down-left": return { "border-bottom": `${h}px solid ${color}`, "border-right": `${w}px solid ${t}` };
    default: return { "border-bottom": `${h}px solid ${color}`, "border-left": `${w}px solid ${t}` };
  }
}

export default function CssTriangle() {
  const c = copy[useI18n().locale];
  const { o, set } = useOpts({ dir: "up" as Dir, w: 120, h: 100, color: "#ff5b1f" });
  const decl = triangle(o.dir, o.w, o.h, o.color);
  const code = `.triangle {\n  width: 0;\n  height: 0;\n${Object.entries(decl).map(([k, v]) => `  ${k}: ${v};`).join("\n")}\n}`;
  const style = Object.fromEntries(Object.entries(decl).map(([k, v]) => [k.replace(/-(\w)/g, (_, x: string) => x.toUpperCase()), v]));
  return (
    <CssStudio code={code} controls={<>
      <Choice label={c.dir} value={o.dir} onChange={set("dir")} options={(["up", "down", "left", "right", "up-left", "up-right", "down-left", "down-right"] as Dir[]).map((d) => ({ value: d, label: c[d] }))} />
      <Slider label={c.w} value={o.w} min={10} max={300} display={(v) => `${v}px`} onChange={set("w")} />
      <Slider label={c.h} value={o.h} min={10} max={300} display={(v) => `${v}px`} onChange={set("h")} />
      <ColorField label={c.color} value={o.color} onChange={set("color")} />
    </>}>
      <div style={{ width: 0, height: 0, ...style }} />
    </CssStudio>
  );
}
