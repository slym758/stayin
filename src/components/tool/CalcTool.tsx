"use client";

import { useMemo, useState } from "react";
import { useI18n } from "@/i18n/client";
import type { Calc, L, Values } from "@/calc/types";
import { defaults } from "@/calc/types";
import { CopyButton } from "@/components/ui/CopyButton";
import { ErrorNote } from "./Panels";

const lab = (x: L | string, locale: "tr" | "en") =>
  typeof x === "string" ? x : x[locale];
const input = "mt-1 w-full rounded-[14px] border border-ink bg-paper px-3 py-2";

/** Renders any declarative calculator: inputs on the left, live results on the right. */
export function CalcTool({ calc }: { calc: Calc }) {
  const { locale } = useI18n();
  const [v, setV] = useState<Values>(() => defaults(calc));
  const set = (k: string, x: Values[string]) => setV((o) => ({ ...o, [k]: x }));
  const res = useMemo(() => {
    try {
      return calc.compute(v, locale);
    } catch (e) {
      return { error: e instanceof Error ? e.message : String(e) };
    }
  }, [calc, v, locale]);

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]">
      <div className="space-y-3">
        {calc.fields.map((f) => {
          const id = `f-${f.key}`;
          if (f.kind === "toggle")
            return (
              <label
                key={f.key}
                className="flex items-center gap-2 text-sm font-medium"
              >
                <input
                  type="checkbox"
                  className="size-4 accent-[var(--ink)]"
                  checked={!!v[f.key]}
                  onChange={(e) => set(f.key, e.currentTarget.checked)}
                />
                {f.label[locale]}
              </label>
            );
          if (f.kind === "choice")
            return (
              <fieldset key={f.key}>
                <legend className="mb-1 text-sm font-medium">
                  {f.label[locale]}
                </legend>
                <div className="flex flex-wrap gap-1.5">
                  {f.options.map((o) => (
                    <button
                      key={o.value}
                      type="button"
                      aria-pressed={v[f.key] === o.value}
                      onClick={() => set(f.key, o.value)}
                      className={`rounded-full border border-ink px-3 py-1 text-sm ${v[f.key] === o.value ? "bg-ink text-paper" : ""}`}
                    >
                      {lab(o.label, locale)}
                    </button>
                  ))}
                </div>
              </fieldset>
            );
          return (
            <label
              key={f.key}
              htmlFor={id}
              className="block text-sm font-medium"
            >
              {f.label[locale]}
              {f.kind === "number" ? (
                <div className="relative">
                  <input
                    id={id}
                    type="number"
                    inputMode="decimal"
                    value={
                      Number.isNaN(v[f.key] as number) ? "" : String(v[f.key])
                    }
                    min={f.min}
                    max={f.max}
                    step={f.step ?? "any"}
                    onChange={(e) =>
                      set(
                        f.key,
                        e.currentTarget.value === ""
                          ? NaN
                          : Number(e.currentTarget.value),
                      )
                    }
                    className={`${input} text-base ${f.unit ? "pe-16" : ""}`}
                  />
                  {f.unit && (
                    <span className="text-graphite pointer-events-none absolute end-3 top-1/2 mt-0.5 -translate-y-1/2 text-sm">
                      {lab(f.unit, locale)}
                    </span>
                  )}
                </div>
              ) : f.kind === "text" && f.area ? (
                <textarea
                  id={id}
                  rows={5}
                  value={String(v[f.key])}
                  onChange={(e) => set(f.key, e.currentTarget.value)}
                  className={`${input} ${f.mono ? "font-mono" : ""} text-sm`}
                />
              ) : (
                <input
                  id={id}
                  type={f.kind === "text" ? "text" : f.kind}
                  value={String(v[f.key])}
                  onChange={(e) => set(f.key, e.currentTarget.value)}
                  className={`${input} text-base ${f.kind === "text" && f.mono ? "font-mono" : ""}`}
                />
              )}
              {f.kind === "number" && f.hint && (
                <span className="text-graphite mt-0.5 block text-xs font-normal">
                  {f.hint[locale]}
                </span>
              )}
            </label>
          );
        })}
      </div>
      <div className="space-y-4" aria-live="polite">
        {res.error ? (
          <ErrorNote>{res.error}</ErrorNote>
        ) : (
          <>
            {res.main && (
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {res.main.map(([k, x], i) => (
                  <div
                    key={i}
                    className={`rounded-[18px] border border-ink p-4 ${i === 0 ? "hl" : "bg-chalk"}`}
                  >
                    <div className="text-graphite text-sm">{k}</div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-display text-3xl font-bold break-all">
                        {x}
                      </span>
                      <CopyButton compact text={x} />
                    </div>
                  </div>
                ))}
              </div>
            )}
            {res.rows && res.rows.length > 0 && (
              <dl className="divide-y divide-ink/15 rounded-[18px] border border-ink bg-chalk px-4 py-1">
                {res.rows.map(([k, x], i) => (
                  <div
                    key={i}
                    className="flex items-center justify-between gap-3 py-2 text-sm"
                  >
                    <dt className="text-graphite">{k}</dt>
                    <dd className="text-end font-medium break-all">{x}</dd>
                  </div>
                ))}
              </dl>
            )}
            {res.table && (
              <div className="max-h-96 overflow-auto rounded-[18px] border border-ink bg-chalk">
                <table className="w-full text-end text-sm tabular-nums">
                  <thead className="text-graphite sticky top-0 bg-chalk">
                    <tr>
                      {res.table.head.map((h, i) => (
                        <th
                          key={i}
                          className={`px-3 py-2 ${i === 0 ? "text-start" : ""}`}
                        >
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {res.table.rows.map((r, i) => (
                      <tr key={i} className="border-t border-ink/15">
                        {r.map((c, j) => (
                          <td
                            key={j}
                            className={`px-3 py-1.5 ${j === 0 ? "text-start" : ""}`}
                          >
                            {c}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
            {res.note && <p className="text-graphite text-sm">{res.note}</p>}
          </>
        )}
      </div>
    </div>
  );
}
