"use client";

import { useState } from "react";
import { ArrowLeftRight } from "lucide-react";
import { useI18n } from "@/i18n/client";
import { convert, nice, QUANTITIES } from "@/calc/units";
import { CopyButton } from "@/components/ui/CopyButton";

const sel =
  "mt-1 w-full rounded-[14px] border border-ink bg-paper px-3 py-2 text-base";

/** Two-way unit converter for one quantity, or all of them when `quantity` is omitted. */
export function UnitTool({ quantity }: { quantity?: string }) {
  const { locale } = useI18n();
  const tr = locale === "tr";
  const [qid, setQid] = useState(quantity ?? "length");
  const q = QUANTITIES[qid];
  const [from, setFrom] = useState(q.def[0]);
  const [to, setTo] = useState(q.def[1]);
  const [value, setValue] = useState("1");
  const x = Number(value.replace(",", "."));
  const pick = (id: string) => {
    setQid(id);
    setFrom(QUANTITIES[id].def[0]);
    setTo(QUANTITIES[id].def[1]);
  };
  const name = (id: string) => {
    const un = q.units.find((u) => u.id === id)!;
    return `${un[locale]} (${un.sym})`;
  };
  const result = Number.isFinite(x)
    ? nice(convert(q, x, from, to), locale)
    : "—";

  return (
    <div className="space-y-5">
      {!quantity && (
        <div className="flex flex-wrap gap-1.5">
          {Object.values(QUANTITIES).map((qq) => (
            <button
              key={qq.id}
              type="button"
              aria-pressed={qid === qq.id}
              onClick={() => pick(qq.id)}
              className={`rounded-full border border-ink px-3 py-1 text-sm ${qid === qq.id ? "bg-ink text-paper" : ""}`}
            >
              {qq[locale]}
            </button>
          ))}
        </div>
      )}
      <div className="grid grid-cols-1 items-end gap-3 md:grid-cols-[1fr_auto_1fr]">
        <div className="space-y-2">
          <label className="block text-sm font-medium">
            {tr ? "Değer" : "Value"}
            <input
              inputMode="decimal"
              value={value}
              onChange={(e) => setValue(e.currentTarget.value)}
              className={`${sel} font-display text-2xl`}
            />
          </label>
          <label className="block text-sm font-medium">
            {tr ? "Kaynak birim" : "From"}
            <select
              value={from}
              onChange={(e) => setFrom(e.currentTarget.value)}
              className={sel}
            >
              {q.units.map((u) => (
                <option key={u.id} value={u.id}>
                  {name(u.id)}
                </option>
              ))}
            </select>
          </label>
        </div>
        <button
          type="button"
          aria-label={tr ? "Birimleri değiştir" : "Swap units"}
          onClick={() => {
            setFrom(to);
            setTo(from);
          }}
          className="mx-auto mb-1 rounded-full border border-ink p-2.5 hover:bg-ink/5"
        >
          <ArrowLeftRight className="size-5" aria-hidden />
        </button>
        <div className="space-y-2">
          <div className="text-sm font-medium">
            {tr ? "Sonuç" : "Result"}
            <div
              className="mt-1 flex items-center justify-between gap-2 rounded-[14px] border border-ink hl px-3 py-2"
              aria-live="polite"
            >
              <span className="font-display text-2xl font-bold break-all">
                {result}
              </span>
              <CopyButton compact text={result} />
            </div>
          </div>
          <label className="block text-sm font-medium">
            {tr ? "Hedef birim" : "To"}
            <select
              value={to}
              onChange={(e) => setTo(e.currentTarget.value)}
              className={sel}
            >
              {q.units.map((u) => (
                <option key={u.id} value={u.id}>
                  {name(u.id)}
                </option>
              ))}
            </select>
          </label>
        </div>
      </div>
      {Number.isFinite(x) && (
        <section className="rounded-[18px] border border-ink bg-chalk p-4">
          <h2 className="font-display mb-2 text-lg font-bold">
            {tr
              ? `${nice(x, locale)} ${q.units.find((u) => u.id === from)!.sym} eşittir`
              : `${nice(x, locale)} ${q.units.find((u) => u.id === from)!.sym} equals`}
          </h2>
          <dl className="grid grid-cols-1 gap-x-6 gap-y-1 text-sm sm:grid-cols-2">
            {q.units
              .filter((u) => u.id !== from)
              .map((u) => (
                <div
                  key={u.id}
                  className="flex justify-between gap-3 border-b border-ink/10 py-1"
                >
                  <dt className="text-graphite">{u[locale]}</dt>
                  <dd className="font-mono">
                    {nice(convert(q, x, from, u.id), locale)} {u.sym}
                  </dd>
                </div>
              ))}
          </dl>
        </section>
      )}
    </div>
  );
}
