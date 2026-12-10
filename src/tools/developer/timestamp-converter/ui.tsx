"use client";

import { useEffect, useState } from "react";
import { useI18n } from "@/i18n/client";
import { Box, ErrorNote, ResultRows, TextInput } from "@/components/tool/Panels";
import { CopyButton } from "@/components/ui/CopyButton";

/** Accepts Unix seconds / milliseconds / microseconds / nanoseconds, ISO 8601, RFC 2822 and most date strings. */
export function parseWhen(input: string): { date: Date; unit?: string } | null {
  const s = input.trim();
  if (!s) return null;
  if (/^-?\d+(\.\d+)?$/.test(s)) {
    const n = Number(s);
    const digits = s.replace(/^-/, "").split(".")[0].length;
    if (digits <= 11) return { date: new Date(n * 1000), unit: "s" };
    if (digits <= 14) return { date: new Date(n), unit: "ms" };
    if (digits <= 17) return { date: new Date(n / 1000), unit: "µs" };
    return { date: new Date(n / 1e6), unit: "ns" };
  }
  const d = new Date(s);
  return Number.isNaN(d.getTime()) ? null : { date: d };
}

function relative(d: Date, now: number, locale: string) {
  const diff = (d.getTime() - now) / 1000;
  const rtf = new Intl.RelativeTimeFormat(locale, { numeric: "auto" });
  const units: [Intl.RelativeTimeFormatUnit, number][] = [["year", 31536000], ["month", 2592000], ["week", 604800], ["day", 86400], ["hour", 3600], ["minute", 60], ["second", 1]];
  for (const [u, sec] of units) if (Math.abs(diff) >= sec || u === "second") return rtf.format(Math.round(diff / sec), u);
  return "";
}

export default function TimestampConverter() {
  const { locale } = useI18n();
  const tr = locale === "tr";
  const [now, setNow] = useState(() => Date.now());
  const [input, setInput] = useState(() => String(Math.floor(Date.now() / 1000)));
  const [tz, setTz] = useState(() => Intl.DateTimeFormat().resolvedOptions().timeZone);
  useEffect(() => { const id = setInterval(() => setNow(Date.now()), 1000); return () => clearInterval(id); }, []);
  const r = parseWhen(input);
  const zones = typeof Intl.supportedValuesOf === "function" ? Intl.supportedValuesOf("timeZone") : [tz, "UTC"];
  const full = (d: Date, timeZone: string) => new Intl.DateTimeFormat(locale, { dateStyle: "full", timeStyle: "long", timeZone }).format(d);
  const valid = r && !Number.isNaN(r.date.getTime());

  return (
    <div className="space-y-4">
      <Box>
        <div className="flex flex-wrap items-center gap-3">
          <span className="text-graphite text-sm">{tr ? "Şu an (Unix saniye)" : "Now (Unix seconds)"}</span>
          <span className="font-display text-3xl font-bold tabular-nums">{Math.floor(now / 1000)}</span>
          <CopyButton compact text={String(Math.floor(now / 1000))} />
          <button type="button" className="rounded-full border-[1.5px] border-ink px-3 py-1 text-sm" onClick={() => setInput(String(Math.floor(Date.now() / 1000)))}>{tr ? "Bunu kullan" : "Use it"}</button>
        </div>
      </Box>
      <TextInput label={tr ? "Zaman damgası ya da tarih (1767225600, 2026-01-01T09:30, …)" : "Timestamp or date (1767225600, 2026-01-01T09:30, …)"} value={input} onChange={setInput} invalid={!valid} />
      <label className="block max-w-sm text-sm font-medium">
        {tr ? "Saat dilimi" : "Time zone"}
        <select value={tz} onChange={(e) => setTz(e.currentTarget.value)} className="mt-1 w-full rounded-[10px] border-[1.5px] border-ink bg-paper px-3 py-2">
          {zones.map((z) => <option key={z}>{z}</option>)}
        </select>
      </label>
      {!valid ? (
        <ErrorNote>{tr ? "Tanınmadı. Unix saniye/milisaniye ya da ISO 8601 tarih yaz." : "Not recognised. Enter Unix seconds/milliseconds or an ISO 8601 date."}</ErrorNote>
      ) : (
        <Box>
          <ResultRows mono={false} rows={[
            [tr ? "Algılanan birim" : "Detected unit", r.unit ? { s: tr ? "saniye" : "seconds", ms: tr ? "milisaniye" : "milliseconds", "µs": tr ? "mikrosaniye" : "microseconds", ns: tr ? "nanosaniye" : "nanoseconds" }[r.unit] : tr ? "tarih metni" : "date string"],
            [tz, full(r.date, tz)],
            ["UTC", full(r.date, "UTC")],
            [tr ? "Göreli" : "Relative", relative(r.date, now, locale)],
            ["ISO 8601", r.date.toISOString()],
            ["RFC 2822", r.date.toUTCString()],
            [tr ? "Unix saniye" : "Unix seconds", String(Math.floor(r.date.getTime() / 1000))],
            [tr ? "Unix milisaniye" : "Unix milliseconds", String(r.date.getTime())],
            [tr ? "Yılın günü / hafta" : "Day of year / week", (() => { const d = r.date; const start = Date.UTC(d.getUTCFullYear(), 0, 1); const doy = Math.floor((d.getTime() - start) / 864e5) + 1; const t = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate())); t.setUTCDate(t.getUTCDate() + 4 - (t.getUTCDay() || 7)); const wk = Math.ceil(((t.getTime() - Date.UTC(t.getUTCFullYear(), 0, 1)) / 864e5 + 1) / 7); return `${doy} / ISO ${wk}`; })()],
          ]} />
        </Box>
      )}
    </div>
  );
}
