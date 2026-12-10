"use client";

import { useState } from "react";
import { useI18n } from "@/i18n/client";
import { Box, Output, TextArea } from "@/components/tool/Panels";
import { NumberField } from "@/components/tool/controls";
import { CopyButton } from "@/components/ui/CopyButton";

const round = (n: number) => String(Math.round(n * 10000) / 10000);

export default function PxToRem() {
  const { locale } = useI18n();
  const tr = locale === "tr";
  const [root, setRoot] = useState(16);
  const [px, setPx] = useState("24");
  const [rem, setRem] = useState("1.5");
  const [css, setCss] = useState(".kart {\n  padding: 24px 32px;\n  font-size: 18px;\n  border: 1px solid #ccc;\n  margin-bottom: 40px;\n}");
  const [skip1, setSkip1] = useState(true);
  const converted = css.replace(/(-?\d*\.?\d+)px\b/g, (m, v) => (skip1 && Math.abs(Number(v)) <= 1 ? m : `${round(Number(v) / root)}rem`));
  const table = [4, 8, 10, 12, 14, 16, 18, 20, 24, 28, 32, 40, 48, 56, 64, 80, 96];

  return (
    <div className="space-y-4">
      <div className="max-w-xs"><NumberField label={tr ? "Kök yazı boyutu (px)" : "Root font size (px)"} value={root} min={1} max={100} onChange={setRoot} /></div>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <label className="text-sm font-medium">px
          <input inputMode="decimal" value={px} onChange={(e) => { setPx(e.currentTarget.value); const n = Number(e.currentTarget.value); if (Number.isFinite(n)) setRem(round(n / root)); }} className="mt-1 w-full rounded-[10px] border-[1.5px] border-ink bg-paper px-3 py-2 font-mono text-2xl" />
        </label>
        <label className="text-sm font-medium">rem / em
          <input inputMode="decimal" value={rem} onChange={(e) => { setRem(e.currentTarget.value); const n = Number(e.currentTarget.value); if (Number.isFinite(n)) setPx(round(n * root)); }} className="mt-1 w-full rounded-[10px] border-[1.5px] border-ink bg-paper px-3 py-2 font-mono text-2xl" />
        </label>
      </div>
      <Box title={tr ? "Hızlı tablo" : "Quick table"}>
        <div className="grid grid-cols-3 gap-x-6 gap-y-1 font-mono text-sm sm:grid-cols-4 lg:grid-cols-6">
          {table.map((p) => <div key={p} className="flex items-center justify-between gap-2"><span>{p}px</span><span className="text-graphite">{round(p / root)}rem</span><CopyButton compact text={`${round(p / root)}rem`} /></div>)}
        </div>
      </Box>
      <Box title={tr ? "CSS içindeki bütün px değerlerini çevir" : "Convert every px value in CSS"}>
        <label className="mb-3 flex items-center gap-2 text-sm"><input type="checkbox" className="accent-[#FF5B1F]" checked={skip1} onChange={(e) => setSkip1(e.currentTarget.checked)} />{tr ? "1px ve altını (kenarlıklar) olduğu gibi bırak" : "Leave 1px and below (borders) as px"}</label>
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          <TextArea label="CSS" value={css} onChange={setCss} rows={8} />
          <Output label={tr ? "Sonuç" : "Result"} value={converted} rows={8} />
        </div>
      </Box>
    </div>
  );
}
