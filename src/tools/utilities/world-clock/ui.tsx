"use client";

import { useEffect, useState } from "react";
import { useI18n } from "@/i18n/client";
import { CITIES, offsetMinutes, offsetText } from "../_lib/zones";

const DEFAULT = ["Europe/Istanbul", "Europe/London", "America/New_York", "America/Los_Angeles", "Asia/Dubai", "Asia/Tokyo", "Asia/Shanghai", "Australia/Sydney"];

function Face({ date, zone }: { date: Date; zone: string }) {
  const p = Object.fromEntries(new Intl.DateTimeFormat("en-US", { timeZone: zone, hour: "numeric", minute: "numeric", second: "numeric", hourCycle: "h23" }).formatToParts(date).map((x) => [x.type, Number(x.value)]));
  const hand = (deg: number, len: number, w: number, c = "currentColor") => <line x1="50" y1="50" x2={50 + len * Math.sin((deg * Math.PI) / 180)} y2={50 - len * Math.cos((deg * Math.PI) / 180)} stroke={c} strokeWidth={w} strokeLinecap="round" />;
  return (
    <svg viewBox="0 0 100 100" className="size-24" aria-hidden>
      <circle cx="50" cy="50" r="46" fill="none" stroke="currentColor" strokeWidth="2.5" />
      {Array.from({ length: 12 }, (_, i) => <line key={i} x1="50" y1="8" x2="50" y2={i % 3 ? 12 : 15} stroke="currentColor" strokeWidth="2" transform={`rotate(${i * 30} 50 50)`} />)}
      {hand((p.hour % 12) * 30 + p.minute * 0.5, 24, 4)}
      {hand(p.minute * 6 + p.second * 0.1, 34, 3)}
      {hand(p.second * 6, 36, 1.5, "#FF5B1F")}
      <circle cx="50" cy="50" r="3" fill="#FF5B1F" />
    </svg>
  );
}

export default function WorldClock() {
  const { locale } = useI18n();
  const tr = locale === "tr";
  const [now, setNow] = useState<Date | null>(null);
  const [zones, setZones] = useState(DEFAULT);
  const [add, setAdd] = useState("Europe/Berlin");
  useEffect(() => { const tick = () => setNow(new Date()); const first = setTimeout(tick, 0); const id = setInterval(tick, 1000); return () => { clearTimeout(first); clearInterval(id); }; }, []);
  if (!now) return null;
  const here = Intl.DateTimeFormat().resolvedOptions().timeZone;
  const mine = offsetMinutes(here, now);
  const name = (z: string) => CITIES.find((c) => c[0] === z)?.[tr ? 1 : 2] ?? z.split("/").pop()!.replace(/_/g, " ");

  return (
    <div className="space-y-5">
      <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {zones.map((z) => {
          const diff = (offsetMinutes(z, now) - mine) / 60;
          return (
            <li key={z} className="relative flex flex-col items-center gap-1 rounded-[12px] border-[1.5px] border-ink bg-chalk p-4 text-center">
              <button type="button" aria-label={tr ? `${name(z)} kaldır` : `Remove ${name(z)}`} onClick={() => setZones((x) => x.filter((y) => y !== z))} className="text-graphite absolute end-2 top-1 px-1">×</button>
              <Face date={now} zone={z} />
              <div className="font-semibold">{name(z)}</div>
              <div className="font-display text-2xl font-bold tabular-nums">{new Intl.DateTimeFormat(locale, { timeZone: z, hour: "2-digit", minute: "2-digit" }).format(now)}</div>
              <div className="text-graphite text-xs">{new Intl.DateTimeFormat(locale, { timeZone: z, weekday: "long", day: "numeric", month: "short" }).format(now)} · {offsetText(offsetMinutes(z, now))}</div>
              <div className="text-xs">{diff === 0 ? (tr ? "senin saatin" : "your time") : `${diff > 0 ? "+" : ""}${diff} ${tr ? "sa" : "h"}`}</div>
            </li>
          );
        })}
      </ul>
      <div className="flex flex-wrap items-end gap-2">
        <label className="min-w-0 flex-1 text-sm font-medium">{tr ? "Şehir ekle" : "Add a city"}
          <select value={add} onChange={(e) => setAdd(e.currentTarget.value)} className="mt-1 w-full rounded-[10px] border-[1.5px] border-ink bg-paper px-3 py-2">
            {(() => { try { return Intl.supportedValuesOf("timeZone"); } catch { return CITIES.map((c) => c[0]); } })().map((z) => <option key={z} value={z}>{z}</option>)}
          </select>
        </label>
        <button type="button" onClick={() => setZones((x) => (x.includes(add) ? x : [...x, add]))} className="rounded-full bg-ink px-4 py-2 text-sm font-medium text-paper">+ {tr ? "Ekle" : "Add"}</button>
      </div>
    </div>
  );
}
