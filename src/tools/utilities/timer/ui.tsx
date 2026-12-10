"use client";

import { useEffect, useRef, useState } from "react";
import { useI18n } from "@/i18n/client";
import { beep, clockText, notify, useTicker } from "../_lib/clock";

const btn = "rounded-full border-[1.5px] border-ink px-5 py-2.5 font-medium";
const PRESETS = [1, 3, 5, 10, 15, 25, 30, 45, 60];

export default function Timer() {
  const tr = useI18n().locale === "tr";
  const [h, setH] = useState(0), [m, setM] = useState(5), [s, setS] = useState(0);
  const [end, setEnd] = useState<number | null>(null);
  const [left, setLeft] = useState<number | null>(null);
  const [done, setDone] = useState(false);
  const fired = useRef(false);
  const now = useTicker(end !== null, 100);
  const total = (h * 3600 + m * 60 + s) * 1000;
  const remaining = end !== null ? Math.max(0, end - now) : left ?? total;

  useEffect(() => {
    if (end === null || now === 0 || now < end || fired.current) return;
    fired.current = true;
    beep(4);
    notify(tr ? "Süre doldu" : "Time's up", "Stayin");
    queueMicrotask(() => { setEnd(null); setLeft(0); setDone(true); });
  }, [now, end, tr]);
  useEffect(() => { document.title = end !== null ? `${clockText(remaining, false)} · ${tr ? "Zamanlayıcı" : "Timer"}` : document.title; }, [remaining, end, tr]);

  const start = () => {
    const ms = left ?? total;
    if (!ms) return;
    if (typeof Notification !== "undefined" && Notification.permission === "default") void Notification.requestPermission();
    fired.current = false;
    setDone(false);
    setEnd(performance.now() + ms);
  };
  const pause = () => { setLeft(remaining); setEnd(null); };
  const reset = () => { setEnd(null); setLeft(null); setDone(false); };
  const preset = (min: number) => { reset(); setH(Math.floor(min / 60)); setM(min % 60); setS(0); };
  const frac = total ? remaining / (left !== null && end === null && left > total ? left : total) : 0;
  const field = (v: number, set: (x: number) => void, label: string, max: number) => (
    <label className="text-sm font-medium">{label}
      <input type="number" min={0} max={max} value={v} disabled={end !== null || left !== null} onChange={(e) => set(Math.min(max, Math.max(0, Number(e.currentTarget.value) || 0)))} className="mt-1 w-20 rounded-[10px] border-[1.5px] border-ink bg-paper px-2 py-2 text-center font-mono text-xl disabled:opacity-50" />
    </label>
  );

  return (
    <div className="space-y-6 text-center">
      <div className="relative mx-auto size-64 sm:size-72">
        <svg viewBox="0 0 100 100" className="size-full -rotate-90" aria-hidden>
          <circle cx="50" cy="50" r="45" fill="none" stroke="currentColor" strokeOpacity="0.12" strokeWidth="6" />
          <circle cx="50" cy="50" r="45" fill="none" stroke="#FF5B1F" strokeWidth="6" strokeLinecap="round" strokeDasharray={2 * Math.PI * 45} strokeDashoffset={2 * Math.PI * 45 * (1 - Math.min(1, frac))} />
        </svg>
        <div className={`font-display absolute inset-0 flex items-center justify-center text-5xl font-bold tabular-nums ${done ? "animate-pulse text-[#FF5B1F]" : ""}`} role="timer">{done ? (tr ? "Bitti!" : "Done!") : clockText(remaining, false)}</div>
      </div>
      <div className="flex justify-center gap-3">{field(h, setH, tr ? "Saat" : "Hours", 99)}{field(m, setM, tr ? "Dakika" : "Minutes", 59)}{field(s, setS, tr ? "Saniye" : "Seconds", 59)}</div>
      <div className="flex flex-wrap justify-center gap-1.5">{PRESETS.map((p) => <button key={p} type="button" onClick={() => preset(p)} className="rounded-full border-[1.5px] border-ink px-3 py-1 text-sm">{p} {tr ? "dk" : "min"}</button>)}</div>
      <div className="flex flex-wrap justify-center gap-3">
        {end === null ? <button type="button" onClick={start} className={`${btn} bg-[#FF5B1F] text-white`}>{left !== null && left > 0 ? (tr ? "Devam" : "Resume") : tr ? "Başlat" : "Start"}</button> : <button type="button" onClick={pause} className={`${btn} bg-ink text-paper`}>{tr ? "Duraklat" : "Pause"}</button>}
        <button type="button" onClick={reset} className={btn}>{tr ? "Sıfırla" : "Reset"}</button>
      </div>
      <p className="text-graphite text-sm">{tr ? "Süre bitince sesli uyarı verilir; izin verirsen sekme arka plandayken bildirim de gelir." : "A sound plays when time is up; allow notifications to be alerted while the tab is in the background."}</p>
    </div>
  );
}
