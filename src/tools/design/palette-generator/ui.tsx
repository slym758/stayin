"use client";

import { useState } from "react";
import { useI18n } from "@/i18n/client";
import { Choice, ColorField } from "@/components/tool/controls";
import { Box, SplitLayout } from "@/components/tool/Panels";
import { Button } from "@/components/ui/Button";
import { CopyButton } from "@/components/ui/CopyButton";
import { intBetween } from "@/core/random";
import { contrast, harmony, hslHex, parseColor, ramp, type Harmony } from "../_lib/css";

const copy = {
  tr: { base: "Ana renk", random: "Rastgele renk", kind: "Uyum", complementary: "Tamamlayıcı", analogous: "Komşu", triadic: "Üçlü", split: "Bölünmüş", tetradic: "Dörtlü", monochrome: "Tek renk", palette: "Palet", ramp: "Ton skalası (50–950)", export: "Dışa aktar", css: "CSS değişkenleri", tw: "Tailwind", json: "JSON" },
  en: { base: "Base colour", random: "Random colour", kind: "Harmony", complementary: "Complementary", analogous: "Analogous", triadic: "Triadic", split: "Split", tetradic: "Tetradic", monochrome: "Monochrome", palette: "Palette", ramp: "Tone scale (50–950)", export: "Export", css: "CSS variables", tw: "Tailwind", json: "JSON" },
};
const KINDS: Harmony[] = ["complementary", "analogous", "triadic", "split", "tetradic", "monochrome"];

function Swatch({ hex, label }: { hex: string; label?: string }) {
  const c = parseColor(hex)!;
  const ink = contrast(c, { r: 0, g: 0, b: 0, a: 1 }) > contrast(c, { r: 255, g: 255, b: 255, a: 1 }) ? "#1a1915" : "#ffffff";
  return (
    <button type="button" onClick={() => void navigator.clipboard.writeText(hex)} className="flex min-h-24 flex-1 flex-col justify-end rounded-[10px] border-[1.5px] border-ink p-2 text-left font-mono text-xs" style={{ background: hex, color: ink }} title={hex}>
      {label && <span className="opacity-80">{label}</span>}
      <span className="font-bold">{hex}</span>
    </button>
  );
}

export default function PaletteGenerator() {
  const c = copy[useI18n().locale];
  const [base, setBase] = useState("#ff5b1f");
  const [kind, setKind] = useState<Harmony>("analogous");
  const [fmt, setFmt] = useState<"css" | "tw" | "json">("css");
  const colors = harmony(base, kind);
  const tones = ramp(base);
  const out =
    fmt === "css"
      ? `:root {\n${colors.map((h, i) => `  --color-${i + 1}: ${h};`).join("\n")}\n${tones.map((t) => `  --brand-${t.name}: ${t.hex};`).join("\n")}\n}`
      : fmt === "tw"
        ? `colors: {\n  brand: {\n${tones.map((t) => `    ${t.name}: "${t.hex}",`).join("\n")}\n  },\n  palette: [${colors.map((h) => `"${h}"`).join(", ")}],\n}`
        : JSON.stringify({ palette: colors, brand: Object.fromEntries(tones.map((t) => [t.name, t.hex])) }, null, 2);
  return (
    <SplitLayout
      aside={
        <>
          <ColorField label={c.base} value={base} onChange={setBase} />
          <Button className="w-full" onClick={() => setBase(hslHex(intBetween(0, 359), intBetween(45, 90), intBetween(40, 65)).toLowerCase())}>{c.random}</Button>
          <Choice<Harmony> label={c.kind} value={kind} onChange={setKind} options={KINDS.map((k) => ({ value: k, label: c[k] }))} />
        </>
      }
    >
      <Box title={c.palette}>
        <div className="flex flex-wrap gap-2">{colors.map((h, i) => <Swatch key={i} hex={h} />)}</div>
      </Box>
      <Box title={c.ramp}>
        <div className="grid grid-cols-4 gap-2 sm:grid-cols-6 lg:grid-cols-11">{tones.map((t) => <Swatch key={t.name} hex={t.hex} label={String(t.name)} />)}</div>
      </Box>
      <Box title={c.export}>
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <Choice label="" value={fmt} onChange={setFmt} options={[{ value: "css", label: c.css }, { value: "tw", label: c.tw }, { value: "json", label: c.json }]} />
          <CopyButton text={out} />
        </div>
        <pre className="overflow-x-auto font-mono text-sm leading-6">{out}</pre>
      </Box>
    </SplitLayout>
  );
}
