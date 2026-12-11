"use client";

import { useMemo, useState } from "react";
import { useI18n } from "@/i18n/client";
import { randomString } from "@/core/random";
import { CopyButton } from "@/components/ui/CopyButton";
import { Choice, Toggle } from "@/components/tool/controls";
import { weakPin } from "./pin";


export default function PinGenerator() {
  const tr = useI18n().locale === "tr";
  const [len, setLen] = useState(6);
  const [count, setCount] = useState(5);
  const [avoid, setAvoid] = useState(true);
  const [seed, setSeed] = useState(0);
  const pins = useMemo(() => {
    void seed;
    return Array.from({ length: count }, () => { let p; do p = randomString(len, "0123456789"); while (avoid && weakPin(p)); return p; });
  }, [len, count, avoid, seed]);

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-end gap-x-6 gap-y-3">
        <Choice label={tr ? "Hane" : "Digits"} value={len} onChange={setLen} options={[4, 5, 6, 8, 10, 12].map((v) => ({ value: v, label: String(v) }))} />
        <Choice label={tr ? "Adet" : "Count"} value={count} onChange={setCount} options={[1, 5, 10, 20].map((v) => ({ value: v, label: String(v) }))} />
        <Toggle label={tr ? "Tahmin edilebilir PIN'leri ele" : "Skip guessable PINs"} checked={avoid} onChange={setAvoid} />
      </div>
      <div className="flex gap-2">
        <button type="button" onClick={() => setSeed((s) => s + 1)} className="rounded-full bg-ink shadow-[0_10px_24px_-12px_rgba(0,0,0,.6)] px-6 py-2.5 font-semibold text-[var(--paper-solid)]">{tr ? "Yeniden üret" : "Regenerate"}</button>
        <CopyButton text={pins.join("\n")} />
      </div>
      <ul className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-5" aria-live="polite">
        {pins.map((p, i) => <li key={i} className="flex items-center justify-between rounded-[14px] border border-ink bg-chalk px-3 py-2"><span className="font-display text-2xl font-bold tracking-[0.2em] tabular-nums">{p}</span><CopyButton text={p} compact /></li>)}
      </ul>
      <p className="text-graphite text-sm">{tr ? `${len} haneli bir PIN için ${(10 ** len).toLocaleString("tr-TR")} olasılık vardır. Eleme açıkken 1111, 1234, 1987, 1212 ve 1221 gibi ilk denenen kalıplar üretilmez.` : `A ${len}-digit PIN has ${(10 ** len).toLocaleString("en-US")} possibilities. With skipping on, patterns tried first, like 1111, 1234, 1987, 1212 and 1221, are never produced.`}</p>
    </div>
  );
}
