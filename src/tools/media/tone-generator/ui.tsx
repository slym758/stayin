"use client";

import { useI18n } from "@/i18n/client";
import { Choice, Slider } from "@/components/tool/controls";
import { noteName, tone, type Wave } from "../_lib/dsp";
import { RATE, SynthTool } from "../_lib/SynthTool";
import { useOpts } from "@/tools/design/_lib/useOpts";

const copy = {
  tr: { freq: "Frekans", wave: "Dalga", sine: "Sinüs", square: "Kare", triangle: "Üçgen", sawtooth: "Testere", dur: "Süre", vol: "Seviye", presets: "Hazır", note: "En yakın nota" },
  en: { freq: "Frequency", wave: "Wave", sine: "Sine", square: "Square", triangle: "Triangle", sawtooth: "Sawtooth", dur: "Duration", vol: "Level", presets: "Presets", note: "Nearest note" },
};

// log slider: position 0…1000 ↔ 20 Hz…20 kHz
const toHz = (p: number) => Math.round(20 * 1000 ** (p / 1000));
const toPos = (hz: number) => Math.round((1000 * Math.log(hz / 20)) / Math.log(1000));

export default function ToneGenerator() {
  const c = copy[useI18n().locale];
  const { o, set } = useOpts({ hz: 440, wave: "sine" as Wave, dur: 3, vol: 0.3 });
  return (
    <SynthTool
      name={`tone-${o.hz}hz`}
      loop
      render={() => [tone(o.wave, o.hz, o.hz, o.dur, RATE, o.vol)]}
      controls={
        <>
          <Slider label={c.freq} value={toPos(o.hz)} min={0} max={1000} display={() => `${o.hz} Hz`} onChange={(p) => set("hz")(toHz(p))} />
          <div className="flex flex-wrap gap-1.5">{[50, 100, 261.63, 440, 1000, 5000, 10000].map((f) => <button key={f} type="button" onClick={() => set("hz")(Math.round(f))} className="hover:bg-hover min-h-8 rounded-full border-[1.5px] border-ink px-2.5 text-xs">{f < 1000 ? f : `${f / 1000}k`} Hz</button>)}</div>
          <Choice<Wave> label={c.wave} value={o.wave} onChange={set("wave")} options={(["sine", "square", "triangle", "sawtooth"] as const).map((v) => ({ value: v, label: c[v] }))} />
          <Slider label={c.dur} value={o.dur} min={1} max={30} display={(v) => `${v} s`} onChange={set("dur")} />
          <Slider label={c.vol} value={o.vol} min={0.05} max={1} step={0.05} display={(v) => `${Math.round(v * 100)}%`} onChange={set("vol")} />
        </>
      }
    >
      <p className="font-display text-5xl font-black">{o.hz} Hz</p>
      <p className="text-graphite">{c.note}: {noteName(o.hz)}</p>
    </SynthTool>
  );
}
