"use client";

import { useRef } from "react";
import { useI18n } from "@/i18n/client";
import { Slider, TextField } from "@/components/tool/controls";
import { DTMF, dtmf } from "../_lib/dsp";
import { RATE, SynthTool } from "../_lib/SynthTool";
import { useOpts } from "@/tools/design/_lib/useOpts";

const copy = {
  tr: { digits: "Tuşlar", hint: "0–9, *, #, A–D; başka karakterler kısa duraklama", tone: "Ton süresi", gap: "Ara" },
  en: { digits: "Keys", hint: "0–9, *, #, A–D; other characters add a short pause", tone: "Tone length", gap: "Gap" },
};
const KEYS = ["1", "2", "3", "A", "4", "5", "6", "B", "7", "8", "9", "C", "*", "0", "#", "D"];

export default function DtmfGenerator() {
  const c = copy[useI18n().locale];
  const { o, set } = useOpts({ digits: "0212 555 01 23", tone: 0.12, gap: 0.08 });
  const ac = useRef<AudioContext | null>(null);
  const press = (k: string) => {
    const a = (ac.current ??= new AudioContext());
    const d = dtmf(k, RATE, 0.15, 0);
    const b = a.createBuffer(1, d.length, RATE);
    b.copyToChannel(d as Float32Array<ArrayBuffer>, 0);
    const s = a.createBufferSource();
    s.buffer = b; s.connect(a.destination); s.start();
    set("digits")(o.digits + k);
  };
  return (
    <SynthTool
      name="dtmf"
      render={() => [dtmf(o.digits, RATE, o.tone, o.gap)]}
      controls={
        <>
          <TextField label={c.digits} hint={c.hint} mono value={o.digits} onChange={set("digits")} />
          <Slider label={c.tone} value={o.tone} min={0.05} max={0.5} step={0.01} display={(v) => `${Math.round(v * 1000)} ms`} onChange={set("tone")} />
          <Slider label={c.gap} value={o.gap} min={0.03} max={0.5} step={0.01} display={(v) => `${Math.round(v * 1000)} ms`} onChange={set("gap")} />
        </>
      }
    >
      <div className="grid max-w-72 grid-cols-4 gap-2">
        {KEYS.map((k) => (
          <button key={k} type="button" title={`${DTMF[k][0]} + ${DTMF[k][1]} Hz`} onClick={() => press(k)} className="hover:bg-hover font-display min-h-14 rounded-[10px] border-[1.5px] border-ink text-xl font-bold">{k}</button>
        ))}
      </div>
    </SynthTool>
  );
}
