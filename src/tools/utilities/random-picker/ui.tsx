"use client";

import { useState } from "react";
import { useI18n } from "@/i18n/client";
import { sample, shuffle } from "@/core/random";
import { CopyButton } from "@/components/ui/CopyButton";
import { Choice, Toggle } from "@/components/tool/controls";

type Mode = "pick" | "shuffle" | "teams";
type Out = { mode: Mode; items: string[][] };

export default function RandomPicker() {
  const tr = useI18n().locale === "tr";
  const [text, setText] = useState(tr ? "Ayşe\nMehmet\nZeynep\nCan\nElif\nBurak\nSelin\nEmre" : "Alice\nBob\nCharlie\nDiana\nEthan\nFiona\nGeorge\nHannah");
  const [mode, setMode] = useState<Mode>("pick");
  const [k, setK] = useState(1);
  const [dedupe, setDedupe] = useState(true);
  const [remove, setRemove] = useState(false);
  const [out, setOut] = useState<Out | null>(null);
  const [spinning, setSpinning] = useState("");

  let items = text.split(/\r?\n|,/).map((s) => s.trim()).filter(Boolean);
  if (dedupe) items = [...new Set(items)];

  const run = () => {
    if (!items.length) return;
    if (mode === "pick") {
      const winners = sample(items, Math.min(k, items.length));
      let i = 0;
      const id = setInterval(() => { setSpinning(items[i++ % items.length]); }, 60);
      setTimeout(() => {
        clearInterval(id);
        setSpinning("");
        setOut({ mode, items: [winners] });
        if (remove) setText(items.filter((x) => !winners.includes(x)).join("\n"));
      }, 900);
    } else if (mode === "shuffle") setOut({ mode, items: [shuffle(items)] });
    else {
      const n = Math.max(2, Math.min(k, items.length));
      const s = shuffle(items), teams: string[][] = Array.from({ length: n }, () => []);
      s.forEach((x, i) => teams[i % n].push(x));
      setOut({ mode, items: teams });
    }
  };

  const label = mode === "pick" ? (tr ? "Kaç kişi seçilsin" : "How many to pick") : (tr ? "Takım sayısı" : "Number of teams");
  const copyText = out ? (out.mode === "teams" ? out.items.map((t, i) => `${tr ? "Takım" : "Team"} ${i + 1}: ${t.join(", ")}`).join("\n") : out.items[0].join("\n")) : "";

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
      <div className="space-y-4">
        <label className="block text-sm font-medium">{tr ? `Liste (${items.length} öğe, satır ya da virgülle ayır)` : `List (${items.length} items, one per line or comma-separated)`}
          <textarea value={text} onChange={(e) => setText(e.currentTarget.value)} rows={10} className="mt-1 w-full resize-y rounded-[12px] border-[1.5px] border-ink bg-paper p-3 text-sm" />
        </label>
        <Choice label={tr ? "Ne yapılsın" : "Mode"} value={mode} onChange={(m) => { setMode(m); setK(m === "teams" ? 2 : 1); }} options={[{ value: "pick", label: tr ? "Kazanan seç" : "Pick winner" }, { value: "shuffle", label: tr ? "Karıştır" : "Shuffle" }, { value: "teams", label: tr ? "Takımlara böl" : "Split into teams" }]} />
        <div className="flex flex-wrap items-end gap-x-6 gap-y-3">
          {mode !== "shuffle" && <label className="text-sm font-medium">{label}<input type="number" min={1} max={items.length || 1} value={k} onChange={(e) => setK(Math.max(1, Number(e.currentTarget.value) || 1))} className="mt-1 block w-24 rounded-[10px] border-[1.5px] border-ink bg-paper px-3 py-2" /></label>}
          <Toggle label={tr ? "Tekrarlananları birleştir" : "Merge duplicates"} checked={dedupe} onChange={setDedupe} />
          {mode === "pick" && <Toggle label={tr ? "Seçileni listeden çıkar" : "Remove winners from list"} checked={remove} onChange={setRemove} />}
        </div>
        <button type="button" onClick={run} disabled={!items.length || !!spinning} className="rounded-full bg-[#FF5B1F] px-6 py-2.5 font-medium text-white disabled:opacity-40">{mode === "pick" ? (tr ? "Çek" : "Draw") : mode === "shuffle" ? (tr ? "Karıştır" : "Shuffle") : (tr ? "Böl" : "Split")}</button>
      </div>
      <div aria-live="polite">
        {spinning ? (
          <div className="grid min-h-48 place-items-center rounded-[12px] border-[1.5px] border-ink bg-chalk font-display text-4xl font-bold opacity-60">{spinning}</div>
        ) : out ? (
          <section className="rounded-[12px] border-[1.5px] border-ink bg-[#FCE3D6] p-5 text-[#1A1915]">
            <div className="mb-2 flex justify-end"><CopyButton text={copyText} compact /></div>
            {out.mode === "pick" ? (
              <div className="space-y-2 text-center">{out.items[0].map((w) => <p key={w} className="font-display text-4xl font-bold">🎉 {w}</p>)}</div>
            ) : out.mode === "shuffle" ? (
              <ol className="list-decimal space-y-1 ps-6">{out.items[0].map((w, i) => <li key={i}>{w}</li>)}</ol>
            ) : (
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">{out.items.map((t, i) => <div key={i} className="rounded-[10px] border-[1.5px] border-ink bg-paper p-3 text-ink"><h3 className="font-bold">{tr ? "Takım" : "Team"} {i + 1} <span className="text-graphite font-normal">({t.length})</span></h3><ul className="mt-1 text-sm">{t.map((x) => <li key={x}>{x}</li>)}</ul></div>)}</div>
            )}
          </section>
        ) : (
          <div className="text-graphite grid min-h-48 place-items-center rounded-[12px] border-[1.5px] border-dashed border-ink/40 p-6 text-center text-sm">{tr ? "Listeyi yaz, sonra çek." : "Enter a list, then draw."}</div>
        )}
      </div>
    </div>
  );
}
