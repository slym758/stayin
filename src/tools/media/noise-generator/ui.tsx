"use client";

import { useI18n } from "@/i18n/client";
import { Choice, Slider } from "@/components/tool/controls";
import { noise } from "../_lib/dsp";
import { RATE, SynthTool } from "../_lib/SynthTool";
import { useOpts } from "@/tools/design/_lib/useOpts";

type Kind = "white" | "pink" | "brown";
const copy = {
  tr: { kind: "Gürültü türü", white: "Beyaz", pink: "Pembe", brown: "Kahverengi", dur: "Süre", vol: "Seviye", about: { white: "Bütün frekanslar eşit: tıslama gibi. Hoparlör testi ve maskeleme için.", pink: "Yükseklere doğru yumuşar: yağmur gibi. Odaklanma ve uyku için sık kullanılır.", brown: "Derin ve boğuk: şelale ya da uzak gök gürültüsü gibi." } },
  en: { kind: "Noise type", white: "White", pink: "Pink", brown: "Brown", dur: "Duration", vol: "Level", about: { white: "All frequencies equal: a hiss. For speaker tests and masking.", pink: "Softer towards the highs: like rain. Popular for focus and sleep.", brown: "Deep and muffled: like a waterfall or distant thunder." } },
};

export default function NoiseGenerator() {
  const c = copy[useI18n().locale];
  const { o, set } = useOpts({ kind: "pink" as Kind, dur: 30, vol: 0.3 });
  return (
    <SynthTool
      name={`${o.kind}-noise`}
      loop
      render={() => [noise(o.kind, o.dur, RATE, o.vol)]}
      controls={
        <>
          <Choice<Kind> label={c.kind} value={o.kind} onChange={set("kind")} options={(["white", "pink", "brown"] as const).map((v) => ({ value: v, label: c[v] }))} />
          <Slider label={c.dur} value={o.dur} min={5} max={600} step={5} display={(v) => (v >= 60 ? `${Math.floor(v / 60)} dk ${v % 60 ? `${v % 60} s` : ""}` : `${v} s`)} onChange={set("dur")} />
          <Slider label={c.vol} value={o.vol} min={0.05} max={1} step={0.05} display={(v) => `${Math.round(v * 100)}%`} onChange={set("vol")} />
        </>
      }
    >
      <p className="max-w-prose">{c.about[o.kind]}</p>
    </SynthTool>
  );
}
