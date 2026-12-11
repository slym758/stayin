"use client";

import { useMemo, useState } from "react";
import { useI18n } from "@/i18n/client";
import { below, unit } from "@/core/random";
import { CopyButton } from "@/components/ui/CopyButton";
import { Choice } from "@/components/tool/controls";

type Style = "any" | "pastel" | "vivid" | "dark" | "gray";

function hslToHex(h: number, s: number, l: number): string {
  s /= 100; l /= 100;
  const k = (n: number) => (n + h / 30) % 12, a = s * Math.min(l, 1 - l);
  const f = (n: number) => Math.round(255 * (l - a * Math.max(-1, Math.min(k(n) - 3, 9 - k(n), 1)))).toString(16).padStart(2, "0");
  return `#${f(0)}${f(8)}${f(4)}`;
}
const hexRgb = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const lum = (h: string) => { const [r, g, b] = hexRgb(h).map((v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };

function make(style: Style): { hex: string; h: number; s: number; l: number } {
  const h = below(360);
  const r = (a: number, b: number) => Math.round(a + unit() * (b - a));
  const [s, l] = style === "pastel" ? [r(45, 80), r(78, 88)] : style === "vivid" ? [r(80, 100), r(45, 58)] : style === "dark" ? [r(35, 70), r(15, 30)] : style === "gray" ? [r(0, 8), r(10, 92)] : [below(101), below(101)];
  return { hex: hslToHex(h, s, l), h, s, l };
}

export default function RandomColor() {
  const tr = useI18n().locale === "tr";
  const [style, setStyle] = useState<Style>("any");
  const [n, setN] = useState(6);
  const [seed, setSeed] = useState(0);
  const colors = useMemo(() => { void seed; return Array.from({ length: n }, () => make(style)); }, [n, style, seed]);

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-end gap-x-6 gap-y-3">
        <Choice label={tr ? "Tarz" : "Style"} value={style} onChange={setStyle} options={[{ value: "any", label: tr ? "Hepsi" : "Any" }, { value: "pastel", label: "Pastel" }, { value: "vivid", label: tr ? "Canlı" : "Vivid" }, { value: "dark", label: tr ? "Koyu" : "Dark" }, { value: "gray", label: tr ? "Gri tonları" : "Grays" }]} />
        <Choice label={tr ? "Adet" : "Count"} value={n} onChange={setN} options={[1, 3, 6, 12, 24].map((v) => ({ value: v, label: String(v) }))} />
        <button type="button" onClick={() => setSeed((s) => s + 1)} className="rounded-full bg-ink shadow-[0_10px_24px_-12px_rgba(0,0,0,.6)] px-6 py-2.5 font-semibold text-[var(--paper-solid)]">{tr ? "Yeni renkler" : "New colors"}</button>
        <CopyButton text={colors.map((c) => c.hex).join(", ")} />
      </div>
      <ul className={`grid gap-3 ${n === 1 ? "grid-cols-1" : "grid-cols-2 sm:grid-cols-3"}`}>
        {colors.map((c, i) => {
          const [r, g, b] = hexRgb(c.hex), fg = lum(c.hex) > 0.4 ? "#1A1915" : "#FFFFFF";
          return (
            <li key={i} className="overflow-hidden rounded-[18px] border border-ink">
              <div className={`flex items-end p-3 ${n === 1 ? "h-64" : "h-32"}`} style={{ background: c.hex, color: fg }}><span className="font-display text-xl font-bold uppercase">{c.hex}</span></div>
              <dl className="space-y-0.5 bg-paper p-3 font-mono text-xs">
                {[["HEX", c.hex.toUpperCase()], ["RGB", `rgb(${r}, ${g}, ${b})`], ["HSL", `hsl(${c.h}, ${c.s}%, ${c.l}%)`]].map(([k, v]) => (
                  <div key={k} className="flex items-center justify-between gap-2"><dt className="text-graphite">{k}</dt><dd className="flex items-center gap-1">{v}<CopyButton text={v} compact /></dd></div>
                ))}
              </dl>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
