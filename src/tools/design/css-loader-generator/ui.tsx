"use client";

import { useI18n } from "@/i18n/client";
import { Choice, ColorField, Slider } from "@/components/tool/controls";
import { CssStudio } from "../_lib/CssStudio";
import { useOpts } from "../_lib/useOpts";

type Kind = "ring" | "dots" | "bars" | "pulse";
const copy = {
  tr: { kind: "Tür", size: "Boyut", color: "Renk", speed: "Hız (bir tur)", ring: "Halka", dots: "Noktalar", bars: "Çubuklar", pulse: "Nabız" },
  en: { kind: "Style", size: "Size", color: "Colour", speed: "Speed (one cycle)", ring: "Ring", dots: "Dots", bars: "Bars", pulse: "Pulse" },
};

export function loaderCss(kind: Kind, size: number, color: string, speed: number): { css: string; html: string } {
  const s = `${speed}s`;
  if (kind === "ring") return { html: `<div class="loader"></div>`, css: `.loader {\n  width: ${size}px;\n  height: ${size}px;\n  border: ${Math.max(2, Math.round(size / 8))}px solid ${color}33;\n  border-top-color: ${color};\n  border-radius: 50%;\n  animation: loader-spin ${s} linear infinite;\n}\n@keyframes loader-spin {\n  to { transform: rotate(360deg); }\n}` };
  if (kind === "pulse") return { html: `<div class="loader"></div>`, css: `.loader {\n  width: ${size}px;\n  height: ${size}px;\n  border-radius: 50%;\n  background: ${color};\n  animation: loader-pulse ${s} ease-out infinite;\n}\n@keyframes loader-pulse {\n  0% { transform: scale(0.2); opacity: 1; }\n  100% { transform: scale(1); opacity: 0; }\n}` };
  const d = Math.round(size / 4);
  if (kind === "dots") return { html: `<div class="loader"><span></span><span></span><span></span></div>`, css: `.loader {\n  display: flex;\n  gap: ${Math.round(d / 2)}px;\n}\n.loader span {\n  width: ${d}px;\n  height: ${d}px;\n  border-radius: 50%;\n  background: ${color};\n  animation: loader-bounce ${s} ease-in-out infinite;\n}\n.loader span:nth-child(2) { animation-delay: ${(speed / 6).toFixed(2)}s; }\n.loader span:nth-child(3) { animation-delay: ${(speed / 3).toFixed(2)}s; }\n@keyframes loader-bounce {\n  0%, 80%, 100% { transform: scale(0.4); opacity: 0.5; }\n  40% { transform: scale(1); opacity: 1; }\n}` };
  return { html: `<div class="loader"><span></span><span></span><span></span><span></span></div>`, css: `.loader {\n  display: flex;\n  align-items: center;\n  gap: ${Math.round(d / 3)}px;\n  height: ${size}px;\n}\n.loader span {\n  width: ${Math.round(d / 1.5)}px;\n  height: 100%;\n  background: ${color};\n  animation: loader-bars ${s} ease-in-out infinite;\n}\n.loader span:nth-child(2) { animation-delay: ${(speed / 8).toFixed(2)}s; }\n.loader span:nth-child(3) { animation-delay: ${(speed / 4).toFixed(2)}s; }\n.loader span:nth-child(4) { animation-delay: ${((3 * speed) / 8).toFixed(2)}s; }\n@keyframes loader-bars {\n  0%, 100% { transform: scaleY(0.3); }\n  50% { transform: scaleY(1); }\n}` };
}

export default function CssLoader() {
  const c = copy[useI18n().locale];
  const { o, set } = useOpts({ kind: "ring" as Kind, size: 56, color: "#ff5b1f", speed: 1 });
  const { css, html } = loaderCss(o.kind, o.size, o.color, o.speed);
  const scoped = css.replace(/\.loader/g, ".stayin-loader-preview .loader");
  return (
    <CssStudio code={`${html}\n\n<style>\n${css}\n</style>`} controls={<>
      <Choice label={c.kind} value={o.kind} onChange={set("kind")} options={(["ring", "dots", "bars", "pulse"] as Kind[]).map((k) => ({ value: k, label: c[k] }))} />
      <Slider label={c.size} value={o.size} min={16} max={140} display={(v) => `${v}px`} onChange={set("size")} />
      <Slider label={c.speed} value={o.speed} min={0.3} max={3} step={0.1} display={(v) => `${v.toFixed(1)} s`} onChange={set("speed")} />
      <ColorField label={c.color} value={o.color} onChange={set("color")} />
    </>}>
      <div className="stayin-loader-preview">
        <style>{scoped}</style>
        <div dangerouslySetInnerHTML={{ __html: html }} />
      </div>
    </CssStudio>
  );
}
