"use client";

import { useI18n } from "@/i18n/client";
import { Choice, NumberField, Slider } from "@/components/tool/controls";
import { tone, type Wave } from "../_lib/dsp";
import { RATE, SynthTool } from "../_lib/SynthTool";
import { useOpts } from "@/tools/design/_lib/useOpts";

const copy = {
  tr: { from: "Başlangıç", to: "Bitiş", dur: "Süre", scale: "Ölçek", log: "Logaritmik", lin: "Doğrusal", wave: "Dalga", vol: "Seviye", tip: "Hoparlör ve kulaklık testlerinde, odadaki tınlamaları ve duyma sınırını bulmak için kullanılır." },
  en: { from: "Start", to: "End", dur: "Duration", scale: "Scale", log: "Logarithmic", lin: "Linear", wave: "Wave", vol: "Level", tip: "Used to test speakers and headphones, find room resonances and check your hearing range." },
};

export default function FrequencySweep() {
  const c = copy[useI18n().locale];
  const { o, set } = useOpts({ from: 20, to: 20000, dur: 10, log: true, wave: "sine" as Wave, vol: 0.3 });
  return (
    <SynthTool
      name={`sweep-${o.from}-${o.to}hz`}
      render={() => [tone(o.wave, o.from, o.to, o.dur, RATE, o.vol, o.log)]}
      controls={
        <>
          <NumberField label={c.from} unit="Hz" value={o.from} max={20000} onChange={set("from")} />
          <NumberField label={c.to} unit="Hz" value={o.to} max={22000} onChange={set("to")} />
          <Slider label={c.dur} value={o.dur} min={1} max={60} display={(v) => `${v} s`} onChange={set("dur")} />
          <Choice label={c.scale} value={o.log ? "log" : "lin"} onChange={(v) => set("log")(v === "log")} options={[{ value: "log", label: c.log }, { value: "lin", label: c.lin }]} />
          <Choice<Wave> label={c.wave} value={o.wave} onChange={set("wave")} options={(["sine", "square", "triangle"] as const).map((v) => ({ value: v, label: { sine: "∿", square: "⊓", triangle: "△" }[v] }))} />
          <Slider label={c.vol} value={o.vol} min={0.05} max={1} step={0.05} display={(v) => `${Math.round(v * 100)}%`} onChange={set("vol")} />
        </>
      }
    >
      <p className="font-display text-3xl font-black">{o.from} → {o.to} Hz</p>
      <p className="text-graphite max-w-prose text-sm">{c.tip}</p>
    </SynthTool>
  );
}
