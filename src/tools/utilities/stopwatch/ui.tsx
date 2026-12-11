"use client";

import { useEffect, useState } from "react";
import { useI18n } from "@/i18n/client";
import { CopyButton } from "@/components/ui/CopyButton";
import { clockText, useTicker } from "../_lib/clock";

const btn = "rounded-full border border-ink px-5 py-2.5 font-medium";

export default function Stopwatch() {
  const tr = useI18n().locale === "tr";
  const [start, setStart] = useState<number | null>(null);
  const [acc, setAcc] = useState(0);
  const [laps, setLaps] = useState<number[]>([]);
  const now = useTicker(start !== null);
  const elapsed = acc + (start !== null ? Math.max(0, now - start) : 0);
  const toggle = () => { if (start === null) setStart(performance.now()); else { setAcc(acc + performance.now() - start); setStart(null); } };
  const lap = () => setLaps((l) => [elapsed, ...l]);
  const reset = () => { setStart(null); setAcc(0); setLaps([]); };

  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement).closest("input, textarea, select, button")) return;
      if (e.code === "Space") { e.preventDefault(); toggle(); }
      if (e.key.toLowerCase() === "l") lap();
      if (e.key.toLowerCase() === "r") reset();
    };
    addEventListener("keydown", k);
    return () => removeEventListener("keydown", k);
  });

  const splits = [...laps].reverse().map((t, i, a) => t - (a[i - 1] ?? 0));
  const best = splits.length > 1 ? Math.min(...splits) : -1, worst = splits.length > 1 ? Math.max(...splits) : -1;
  const report = splits.map((s, i) => `${i + 1}\t${clockText(s)}\t${clockText([...laps].reverse()[i])}`).join("\n");

  return (
    <div className="space-y-6 text-center">
      <div className="font-display text-7xl font-bold tabular-nums sm:text-8xl" role="timer" aria-live="off">{clockText(elapsed)}</div>
      <div className="flex flex-wrap justify-center gap-3">
        <button type="button" onClick={toggle} className={`${btn} ${start === null ? "bg-ink text-[var(--paper-solid)]" : "bg-ink text-paper"}`}>{start === null ? (elapsed ? (tr ? "Devam" : "Resume") : tr ? "Başlat" : "Start") : tr ? "Durdur" : "Stop"}</button>
        <button type="button" onClick={lap} disabled={start === null} className={`${btn} disabled:opacity-40`}>{tr ? "Tur" : "Lap"}</button>
        <button type="button" onClick={reset} className={btn}>{tr ? "Sıfırla" : "Reset"}</button>
      </div>
      <p className="text-graphite text-sm">{tr ? "Kısayollar: Boşluk başlat/durdur · L tur · R sıfırla" : "Shortcuts: Space start/stop · L lap · R reset"}</p>
      {splits.length > 0 && (
        <div className="mx-auto max-w-md text-start">
          <div className="mb-1 flex justify-end"><CopyButton text={report} /></div>
          <table className="w-full font-mono text-sm tabular-nums">
            <thead className="text-graphite"><tr><th className="py-1 text-start">#</th><th className="text-end">{tr ? "Tur" : "Lap"}</th><th className="text-end">{tr ? "Toplam" : "Total"}</th></tr></thead>
            <tbody>
              {splits.map((s, i) => ({ s, i })).reverse().map(({ s, i }) => (
                <tr key={i} className={`border-t border-ink/15 ${s === best ? "text-[#2e9e5b]" : s === worst ? "text-[#d4483b]" : ""}`}>
                  <td className="py-1">{i + 1}</td><td className="text-end">{clockText(s)}</td><td className="text-end">{clockText([...laps].reverse()[i])}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
