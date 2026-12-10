"use client";

import { useI18n } from "@/i18n/client";
import { NumberField, Slider } from "@/components/tool/controls";
import { CssStudio } from "../_lib/CssStudio";
import { cssText, num } from "../_lib/css";
import { useOpts } from "../_lib/useOpts";

const copy = {
  tr: { width: "Kapsayıcı genişliği", cols: "Sütun sayısı", gutter: "Sütun arası boşluk", margin: "Kenar boşluğu", col: "Sütun genişliği", content: "İçerik alanı", colPct: "Sütun (yüzde)", span: "Örnek: {n} sütun", },
  en: { width: "Container width", cols: "Columns", gutter: "Gutter", margin: "Outer margin", col: "Column width", content: "Content area", colPct: "Column (percent)", span: "Example: {n} columns" },
};

export default function GridCalculator() {
  const c = copy[useI18n().locale];
  const { o, set } = useOpts({ width: 1200, cols: 12, gutter: 24, margin: 32 });
  const content = o.width - 2 * o.margin;
  const col = (content - o.gutter * (o.cols - 1)) / o.cols;
  const span = (n: number) => col * n + o.gutter * (n - 1);
  const code = `${cssText({ maxWidth: `${o.width}px`, marginInline: "auto", paddingInline: `${o.margin}px`, display: "grid", gridTemplateColumns: `repeat(${o.cols}, minmax(0, 1fr))`, columnGap: `${o.gutter}px` }, ".container")}\n\n/* ${c.col}: ${num(col, 2)}px */`;
  return (
    <CssStudio
      stage={{ background: "#fdfaf3" }}
      stageClass="!place-items-stretch !p-3"
      code={code}
      controls={
        <>
          <NumberField label={c.width} unit="px" value={o.width} onChange={set("width")} />
          <Slider label={c.cols} value={o.cols} min={1} max={24} onChange={set("cols")} />
          <Slider label={c.gutter} value={o.gutter} min={0} max={64} display={(v) => `${v}px`} onChange={set("gutter")} />
          <Slider label={c.margin} value={o.margin} min={0} max={120} display={(v) => `${v}px`} onChange={set("margin")} />
        </>
      }
    >
      <div className="space-y-4">
        <dl className="grid grid-cols-3 gap-2">
          {([[c.col, col > 0 ? `${num(col, 2)}px` : "—"], [c.content, `${content}px`], [c.colPct, `${num((col / content) * 100, 3)}%`]] as const).map(([k, v]) => (
            <div key={k} className="rounded-[10px] border-[1.5px] border-[#1a1915] bg-white p-3">
              <dt className="text-xs opacity-70">{k}</dt>
              <dd className="font-display text-xl font-bold">{v}</dd>
            </div>
          ))}
        </dl>
        <div className="grid h-40" style={{ gridTemplateColumns: `repeat(${o.cols}, minmax(0, 1fr))`, columnGap: `${(o.gutter / o.width) * 100}%`, paddingInline: `${(o.margin / o.width) * 100}%` }}>
          {Array.from({ length: o.cols }, (_, i) => <div key={i} className="rounded-[4px] bg-[#ff8a5b]/35" />)}
        </div>
        <ul className="grid opacity-70 grid-cols-2 gap-1 font-mono text-xs sm:grid-cols-4">
          {[2, 3, 4, 6, 8, 12].filter((n) => n <= o.cols).map((n) => <li key={n}>{c.span.replace("{n}", String(n))}: {num(span(n), 1)}px</li>)}
        </ul>
      </div>
    </CssStudio>
  );
}
