"use client";

import { useI18n } from "@/i18n/client";
import { Choice, Slider } from "@/components/tool/controls";
import { binaural } from "../_lib/dsp";
import { RATE, SynthTool } from "../_lib/SynthTool";
import { useOpts } from "@/tools/design/_lib/useOpts";

const BANDS: [number, string, string][] = [[2, "Delta (2 Hz)", "Delta (2 Hz)"], [6, "Teta (6 Hz)", "Theta (6 Hz)"], [10, "Alfa (10 Hz)", "Alpha (10 Hz)"], [18, "Beta (18 Hz)", "Beta (18 Hz)"], [40, "Gama (40 Hz)", "Gamma (40 Hz)"]];
const copy = {
  tr: { band: "Vuru frekansı", carrier: "Taşıyıcı ton", dur: "Süre", vol: "Seviye", left: "Sol kulak", right: "Sağ kulak", note: "Kulaklıkla dinle: iki kulağa biraz farklı tonlar gider, beyin farkı bir vuru olarak algılar. Rahatlama ya da odak için kullanılır; tıbbi etkisi kanıtlanmış değildir." },
  en: { band: "Beat frequency", carrier: "Carrier tone", dur: "Duration", vol: "Level", left: "Left ear", right: "Right ear", note: "Use headphones: each ear gets a slightly different tone and the brain hears the difference as a beat. Used for relaxation or focus; medical effects are not proven." },
};

export default function BinauralBeats() {
  const { locale } = useI18n();
  const c = copy[locale];
  const { o, set } = useOpts({ beat: 10, carrier: 200, dur: 120, vol: 0.3 });
  return (
    <SynthTool
      name={`binaural-${o.beat}hz`}
      loop
      render={() => binaural(o.carrier, o.beat, o.dur, RATE, o.vol)}
      controls={
        <>
          <Choice label={c.band} value={o.beat} onChange={set("beat")} options={BANDS.map(([v, tr, en]) => ({ value: v, label: locale === "tr" ? tr : en }))} />
          <Slider label={c.carrier} value={o.carrier} min={80} max={500} step={5} display={(v) => `${v} Hz`} onChange={set("carrier")} />
          <Slider label={c.dur} value={o.dur} min={30} max={1800} step={30} display={(v) => `${Math.round(v / 60)} dk`} onChange={set("dur")} />
          <Slider label={c.vol} value={o.vol} min={0.05} max={1} step={0.05} display={(v) => `${Math.round(v * 100)}%`} onChange={set("vol")} />
        </>
      }
    >
      <p className="font-mono text-sm">{c.left}: {o.carrier - o.beat / 2} Hz · {c.right}: {o.carrier + o.beat / 2} Hz</p>
      <p className="text-graphite max-w-prose text-sm">{c.note}</p>
    </SynthTool>
  );
}
