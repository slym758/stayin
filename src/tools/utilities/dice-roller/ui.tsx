"use client";

import { useState } from "react";
import { useI18n } from "@/i18n/client";
import { intBetween } from "@/core/random";
import { ErrorNote } from "@/components/tool/Panels";
import { parseDice } from "./dice";

const PRESETS = ["1d6", "2d6", "1d20", "3d6", "4d6", "1d100", "2d10", "1d4", "1d8", "1d12"];
const PIPS: Record<number, [number, number][]> = { 1: [[1, 1]], 2: [[0, 0], [2, 2]], 3: [[0, 0], [1, 1], [2, 2]], 4: [[0, 0], [2, 0], [0, 2], [2, 2]], 5: [[0, 0], [2, 0], [1, 1], [0, 2], [2, 2]], 6: [[0, 0], [2, 0], [0, 1], [2, 1], [0, 2], [2, 2]] };


function Die({ v, sides }: { v: number; sides: number }) {
  if (sides !== 6) return <div className="grid size-16 place-items-center rounded-[14px] border-[2px] border-ink bg-paper font-display text-2xl font-bold shadow-[3px_3px_0_var(--ink)]">{v}</div>;
  return (
    <svg viewBox="0 0 60 60" className="size-16" role="img" aria-label={String(v)}>
      <rect x="2" y="2" width="54" height="54" rx="12" fill="var(--paper)" stroke="var(--ink)" strokeWidth="2.5" />
      {PIPS[v].map(([x, y], i) => <circle key={i} cx={14 + x * 15} cy={14 + y * 15} r="5" fill={v === 1 ? "#FF5B1F" : "var(--ink)"} />)}
    </svg>
  );
}

export default function DiceRoller() {
  const tr = useI18n().locale === "tr";
  const [expr, setExpr] = useState("2d6");
  const [roll, setRoll] = useState<{ expr: string; vals: number[]; sides: number; mod: number; total: number } | null>(null);
  const [hist, setHist] = useState<string[]>([]);
  const [coin, setCoin] = useState<string | null>(null);
  const p = parseDice(expr);

  const go = (e = expr) => {
    const d = parseDice(e);
    if (!d) return;
    const vals = Array.from({ length: d.n }, () => intBetween(1, d.sides));
    const total = vals.reduce((a, b) => a + b, 0) + d.mod;
    setRoll({ expr: e, vals, sides: d.sides, mod: d.mod, total });
    setHist((h) => [`${e}: ${vals.join(" + ")}${d.mod ? ` ${d.mod > 0 ? "+" : "−"} ${Math.abs(d.mod)}` : ""} = ${total}`, ...h].slice(0, 20));
  };
  const flip = () => setCoin(intBetween(0, 1) ? (tr ? "Yazı" : "Tails") : (tr ? "Tura" : "Heads"));

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end gap-2">
        <label className="text-sm font-medium">{tr ? "Zar ifadesi (ör. 2d6+3)" : "Dice notation (e.g. 2d6+3)"}
          <input value={expr} onChange={(e) => setExpr(e.currentTarget.value)} onKeyDown={(e) => e.key === "Enter" && go()} className="mt-1 block w-48 rounded-[14px] border border-ink bg-paper px-3 py-2 font-mono" />
        </label>
        <button type="button" disabled={!p} onClick={() => go()} className="rounded-full bg-ink shadow-[0_10px_24px_-12px_rgba(0,0,0,.6)] px-6 py-2.5 font-semibold text-[var(--paper-solid)] disabled:opacity-40">{tr ? "Zar at" : "Roll"}</button>
      </div>
      <div className="flex flex-wrap gap-1.5">{PRESETS.map((x) => <button key={x} type="button" onClick={() => { setExpr(x); go(x); }} className="rounded-full border border-ink px-3 py-1 font-mono text-sm">{x}</button>)}</div>
      {!p && <ErrorNote>{tr ? "Biçim: [adet]d[yüz][+/-ek], en fazla 100 zar ve 1000 yüz." : "Format: [count]d[sides][+/-mod], up to 100 dice and 1000 sides."}</ErrorNote>}
      {roll && (
        <section className="rounded-[18px] border border-ink bg-chalk p-5 text-center" aria-live="polite">
          <div className="flex flex-wrap justify-center gap-3">{roll.vals.slice(0, 30).map((v, i) => <Die key={i} v={v} sides={roll.sides} />)}</div>
          {roll.vals.length > 30 && <p className="text-graphite mt-2 text-sm">+{roll.vals.length - 30}</p>}
          <p className="mt-4 text-graphite text-sm">{roll.expr}{roll.mod ? ` (${roll.mod > 0 ? "+" : ""}${roll.mod})` : ""}</p>
          <p className="font-display text-6xl font-bold">{roll.total}</p>
        </section>
      )}
      <div className="flex flex-wrap items-center gap-4 rounded-[18px] border border-ink p-4">
        <button type="button" onClick={flip} className="rounded-full border border-ink px-5 py-2 font-medium">🪙 {tr ? "Yazı tura at" : "Flip a coin"}</button>
        {coin && <span className="font-display text-3xl font-bold" aria-live="polite">{coin}</span>}
      </div>
      {hist.length > 1 && (
        <details><summary className="cursor-pointer text-sm font-medium">{tr ? "Geçmiş" : "History"}</summary>
          <ul className="mt-2 space-y-0.5 font-mono text-sm">{hist.map((h, i) => <li key={i}>{h}</li>)}</ul>
        </details>
      )}
    </div>
  );
}
