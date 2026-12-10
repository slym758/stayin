"use client";

import { useMemo, useState } from "react";
import { useI18n } from "@/i18n/client";
import { Box, ErrorNote, TextInput } from "@/components/tool/Panels";
import { describeCron, nextRuns, parseCron } from "../_lib/cron";

const PRESETS: [string, { tr: string; en: string }][] = [
  ["*/5 * * * *", { tr: "5 dakikada bir", en: "Every 5 minutes" }],
  ["0 * * * *", { tr: "Saat başı", en: "Hourly" }],
  ["0 9 * * 1-5", { tr: "Hafta içi 09:00", en: "Weekdays 09:00" }],
  ["0 0 * * *", { tr: "Her gece yarısı", en: "Daily at midnight" }],
  ["30 18 * * 5", { tr: "Cuma 18:30", en: "Friday 18:30" }],
  ["0 3 1 * *", { tr: "Ayın 1'i 03:00", en: "1st of month 03:00" }],
  ["0 0 1 1 *", { tr: "Yılbaşı", en: "New Year" }],
];
const FIELDS = [
  { tr: "Dakika", en: "Minute", range: "0–59" },
  { tr: "Saat", en: "Hour", range: "0–23" },
  { tr: "Ayın günü", en: "Day of month", range: "1–31" },
  { tr: "Ay", en: "Month", range: "1–12, jan–dec" },
  { tr: "Haftanın günü", en: "Day of week", range: "0–6, sun–sat" },
];

export default function CronHelper() {
  const { locale } = useI18n();
  const tr = locale === "tr";
  const [expr, setExpr] = useState("0 9 * * 1-5");
  const res = useMemo(() => {
    try {
      const c = parseCron(expr);
      return { ok: true as const, c, text: describeCron(c, locale), runs: nextRuns(c, new Date(), 10) };
    } catch (e) {
      return { ok: false as const, error: e instanceof Error ? e.message : String(e) };
    }
  }, [expr, locale]);
  const fields = expr.trim().split(/\s+/);
  const fmt = new Intl.DateTimeFormat(locale, { weekday: "short", year: "numeric", month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" });

  return (
    <div className="space-y-4">
      <TextInput label={tr ? "Cron ifadesi" : "Cron expression"} value={expr} onChange={setExpr} invalid={!res.ok} />
      <div className="flex flex-wrap gap-2">
        {PRESETS.map(([e, l]) => (
          <button key={e} type="button" onClick={() => setExpr(e)} className="rounded-full border-[1.5px] border-ink px-3 py-1 text-sm hover:bg-ink/5">{l[locale]}</button>
        ))}
      </div>
      {!res.ok && <ErrorNote>{tr ? "Geçersiz ifade: " : "Invalid expression: "}{res.error}</ErrorNote>}
      {res.ok && <p className="font-display text-2xl font-bold" aria-live="polite">{res.text}</p>}
      <div className="grid grid-cols-5 gap-2 text-center">
        {FIELDS.map((f, i) => (
          <div key={i} className="rounded-[12px] border-[1.5px] border-ink bg-chalk p-2">
            <div className="font-mono text-lg break-all">{fields[i] ?? "·"}</div>
            <div className="text-sm">{f[locale]}</div>
            <div className="text-graphite text-xs">{f.range}</div>
          </div>
        ))}
      </div>
      {res.ok && (
        <Box title={tr ? "Sonraki 10 çalışma (yerel saat)" : "Next 10 runs (local time)"}>
          <ol className="space-y-1 font-mono text-sm">
            {res.runs.map((d, i) => <li key={i}>{fmt.format(d)}</li>)}
            {!res.runs.length && <li>{tr ? "Önümüzdeki 5 yılda çalışma yok." : "No runs in the next 5 years."}</li>}
          </ol>
        </Box>
      )}
      <Box title={tr ? "Söz dizimi" : "Syntax"}>
        <ul className="text-graphite space-y-1 text-sm">
          <li><code className="font-mono text-ink">*</code> {tr ? "her değer" : "every value"} · <code className="font-mono text-ink">1-5</code> {tr ? "aralık" : "range"} · <code className="font-mono text-ink">1,15</code> {tr ? "liste" : "list"} · <code className="font-mono text-ink">*/10</code> {tr ? "adım" : "step"}</li>
          <li><code className="font-mono text-ink">@hourly @daily @weekly @monthly @yearly</code></li>
          <li>{tr ? "Ayın günü ve haftanın günü birlikte kısıtlanırsa ikisinden biri tutması yeterlidir (klasik cron davranışı)." : "If both day-of-month and day-of-week are restricted, either one matching is enough (classic cron behaviour)."}</li>
        </ul>
      </Box>
    </div>
  );
}
