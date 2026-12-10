"use client";

import { useI18n } from "@/i18n/client";
import { Choice, NumberField, TextField } from "@/components/tool/controls";
import { CssStudio } from "../_lib/CssStudio";
import { num, typeScale } from "../_lib/css";
import { useOpts } from "../_lib/useOpts";

const RATIOS: [number, string, string][] = [[1.067, "Minor second", "Küçük ikili"], [1.125, "Major second", "Büyük ikili"], [1.2, "Minor third", "Küçük üçlü"], [1.25, "Major third", "Büyük üçlü"], [1.333, "Perfect fourth", "Tam dörtlü"], [1.414, "Augmented fourth", "Artık dörtlü"], [1.5, "Perfect fifth", "Tam beşli"], [1.618, "Golden ratio", "Altın oran"]];
const NAMES = ["xs", "sm", "base", "lg", "xl", "2xl", "3xl", "4xl", "5xl", "6xl"];
const copy = {
  tr: { base: "Temel boyut", ratio: "Oran", sample: "Örnek metin", text: "Hızlı kahverengi tilki tembel köpeğin üstünden atlar", unit: "Birim" },
  en: { base: "Base size", ratio: "Ratio", sample: "Sample text", text: "The quick brown fox jumps over the lazy dog", unit: "Unit" },
};

export default function TypeScale() {
  const { locale } = useI18n();
  const c = copy[locale];
  const { o, set } = useOpts({ base: 16, ratio: 1.25, text: "", unit: "rem" as "rem" | "px" });
  const steps = typeScale(o.base, o.ratio, 2, 7);
  const v = (px: number) => (o.unit === "rem" ? `${num(px / 16, 4)}rem` : `${num(px, 2)}px`);
  const code = `:root {\n${steps.map((s) => `  --text-${NAMES[s.step + 2]}: ${v(s.px)};`).join("\n")}\n}`;
  return (
    <CssStudio
      stage={{ background: "#fdfaf3" }}
      stageClass="!place-items-stretch"
      code={code}
      controls={
        <>
          <NumberField label={c.base} unit="px" value={o.base} onChange={set("base")} />
          <Choice label={c.ratio} value={o.ratio} onChange={set("ratio")} options={RATIOS.map(([r, en, tr]) => ({ value: r, label: `${r} · ${locale === "tr" ? tr : en}` }))} />
          <Choice label={c.unit} value={o.unit} onChange={set("unit")} options={[{ value: "rem", label: "rem" }, { value: "px", label: "px" }]} />
          <TextField label={c.sample} placeholder={c.text} value={o.text} onChange={set("text")} />
        </>
      }
    >
      <ol className="space-y-3 overflow-hidden">
        {[...steps].reverse().map((s) => (
          <li key={s.step} className="flex items-baseline gap-4 border-b border-ink/10 pb-2">
            <span className="text-graphite w-24 shrink-0 font-mono text-xs">{NAMES[s.step + 2]} · {num(s.px, 1)}px</span>
            <span className="truncate leading-tight font-semibold" style={{ fontSize: s.px }}>{o.text || c.text}</span>
          </li>
        ))}
      </ol>
    </CssStudio>
  );
}
