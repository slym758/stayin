"use client";

import { useEffect, useRef, useState } from "react";
import { useI18n } from "@/i18n/client";
import { beep, clockText, notify, useTicker } from "../_lib/clock";

type Phase = "work" | "short" | "long";
const btn = "rounded-full border-[1.5px] border-ink px-5 py-2.5 font-medium";
const COLORS: Record<Phase, string> = { work: "#FF5B1F", short: "#2e9e5b", long: "#1e8fb5" };

export default function Pomodoro() {
  const tr = useI18n().locale === "tr";
  const [len, setLen] = useState({ work: 25, short: 5, long: 15, every: 4 });
  const [phase, setPhase] = useState<Phase>("work");
  const [done, setDone] = useState(0);
  const [end, setEnd] = useState<number | null>(null);
  const [left, setLeft] = useState<number | null>(null);
  const [auto, setAuto] = useState(true);
  const fired = useRef(false);
  const title = useRef("");
  const now = useTicker(end !== null, 200);
  const total = len[phase] * 60e3;
  const remaining = end !== null ? Math.max(0, end - now) : left ?? total;
  const label = { work: tr ? "Odaklan" : "Focus", short: tr ? "Kısa mola" : "Short break", long: tr ? "Uzun mola" : "Long break" };

  useEffect(() => { title.current = document.title; return () => { document.title = title.current; }; }, []);
  useEffect(() => { if (end !== null) document.title = `${clockText(remaining, false)} · ${label[phase]}`; else if (title.current) document.title = title.current; });

  useEffect(() => {
    if (end === null || now === 0 || now < end || fired.current) return;
    fired.current = true;
    beep(phase === "work" ? 3 : 2, phase === "work" ? 660 : 990);
    const nextDone = phase === "work" ? done + 1 : done;
    const next: Phase = phase === "work" ? (nextDone % len.every === 0 ? "long" : "short") : "work";
    notify(tr ? `${label[phase]} bitti` : `${label[phase]} finished`, tr ? `Sırada: ${label[next]}` : `Next: ${label[next]}`);
    queueMicrotask(() => {
      setDone(nextDone);
      setPhase(next);
      setLeft(null);
      fired.current = false;
      setEnd(auto ? performance.now() + len[next] * 60e3 : null);
    });
  });

  const start = () => {
    if (typeof Notification !== "undefined" && Notification.permission === "default") void Notification.requestPermission();
    fired.current = false;
    setEnd(performance.now() + (left ?? total));
  };
  const pause = () => { setLeft(remaining); setEnd(null); };
  const go = (p: Phase) => { setPhase(p); setEnd(null); setLeft(null); };
  const set = (k: keyof typeof len, v: number) => setLen((o) => ({ ...o, [k]: Math.max(1, Math.min(180, v || 1)) }));

  return (
    <div className="space-y-6 text-center">
      <div className="flex flex-wrap justify-center gap-1.5">
        {(["work", "short", "long"] as Phase[]).map((p) => <button key={p} type="button" aria-pressed={phase === p} onClick={() => go(p)} className={`rounded-full border-[1.5px] border-ink px-4 py-1.5 text-sm ${phase === p ? "bg-ink text-paper" : ""}`}>{label[p]}</button>)}
      </div>
      <div className="relative mx-auto size-64 sm:size-72">
        <svg viewBox="0 0 100 100" className="size-full -rotate-90" aria-hidden>
          <circle cx="50" cy="50" r="45" fill="none" stroke="currentColor" strokeOpacity="0.12" strokeWidth="6" />
          <circle cx="50" cy="50" r="45" fill="none" stroke={COLORS[phase]} strokeWidth="6" strokeLinecap="round" strokeDasharray={2 * Math.PI * 45} strokeDashoffset={2 * Math.PI * 45 * (1 - remaining / total)} />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="font-display text-5xl font-bold tabular-nums" role="timer">{clockText(remaining, false)}</span>
          <span className="text-graphite text-sm">{label[phase]}</span>
        </div>
      </div>
      <div className="flex flex-wrap justify-center gap-3">
        {end === null ? <button type="button" onClick={start} className={`${btn} text-white`} style={{ background: COLORS[phase] }}>{left !== null ? (tr ? "Devam" : "Resume") : tr ? "Başlat" : "Start"}</button> : <button type="button" onClick={pause} className={`${btn} bg-ink text-paper`}>{tr ? "Duraklat" : "Pause"}</button>}
        <button type="button" onClick={() => go(phase)} className={btn}>{tr ? "Sıfırla" : "Reset"}</button>
      </div>
      <p className="font-medium" aria-live="polite">{tr ? `Tamamlanan pomodoro: ${done}` : `Pomodoros done: ${done}`} {"🍅".repeat(Math.min(done, 12))}</p>
      <details className="mx-auto max-w-md rounded-[12px] border-[1.5px] border-ink bg-chalk p-4 text-start">
        <summary className="cursor-pointer font-medium">{tr ? "Ayarlar" : "Settings"}</summary>
        <div className="mt-3 grid grid-cols-2 gap-3 text-sm">
          {([["work", tr ? "Odak (dk)" : "Focus (min)"], ["short", tr ? "Kısa mola (dk)" : "Short break (min)"], ["long", tr ? "Uzun mola (dk)" : "Long break (min)"], ["every", tr ? "Uzun mola her" : "Long break every"]] as [keyof typeof len, string][]).map(([k, l]) => (
            <label key={k} className="font-medium">{l}<input type="number" min={1} value={len[k]} onChange={(e) => set(k, Number(e.currentTarget.value))} className="mt-1 w-full rounded-[10px] border-[1.5px] border-ink bg-paper px-2 py-1.5" /></label>
          ))}
          <label className="col-span-2 flex items-center gap-2"><input type="checkbox" className="accent-[#FF5B1F]" checked={auto} onChange={(e) => setAuto(e.currentTarget.checked)} />{tr ? "Sonraki aşamayı otomatik başlat" : "Start the next phase automatically"}</label>
        </div>
      </details>
    </div>
  );
}
