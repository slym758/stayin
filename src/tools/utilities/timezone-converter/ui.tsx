"use client";

import { useMemo, useState } from "react";
import { useI18n } from "@/i18n/client";
import { CopyButton } from "@/components/ui/CopyButton";
import { allZones, CITIES, offsetMinutes, offsetText, zonedToInstant } from "../_lib/zones";

const sel = "mt-1 w-full rounded-[10px] border-[1.5px] border-ink bg-paper px-3 py-2";

export default function TimezoneConverter() {
  const { locale } = useI18n();
  const tr = locale === "tr";
  const here = Intl.DateTimeFormat().resolvedOptions().timeZone;
  const [from, setFrom] = useState(here);
  const [when, setWhen] = useState(() => { const d = new Date(); d.setMinutes(0, 0, 0); d.setHours(d.getHours() + 1); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}T${String(d.getHours()).padStart(2, "0")}:00`; });
  const [targets, setTargets] = useState<string[]>(["Europe/London", "America/New_York", "Asia/Tokyo"].filter((z) => z !== here));
  const [add, setAdd] = useState("Europe/Berlin");
  const zones = useMemo(() => allZones(), []);
  const instant = useMemo(() => { try { return zonedToInstant(when, from); } catch { return null; } }, [when, from]);
  const city = (z: string) => CITIES.find((c) => c[0] === z)?.[tr ? 1 : 2] ?? z.split("/").pop()!.replace(/_/g, " ");
  const fmt = (z: string) => (instant ? new Intl.DateTimeFormat(locale, { timeZone: z, weekday: "short", day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" }).format(instant) : "—");
  const hour = (z: string) => (instant ? Number(new Intl.DateTimeFormat("en-US", { timeZone: z, hour: "numeric", hourCycle: "h23" }).format(instant)) : 0);
  const summary = [from, ...targets].map((z) => `${city(z)}: ${fmt(z)}`).join("\n");

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <label className="block text-sm font-medium">{tr ? "Tarih ve saat" : "Date and time"}<input type="datetime-local" value={when} onChange={(e) => setWhen(e.currentTarget.value)} className={sel} /></label>
        <label className="block text-sm font-medium">{tr ? "Bu saat diliminde" : "In this time zone"}<select value={from} onChange={(e) => setFrom(e.currentTarget.value)} className={sel}>{zones.map((z) => <option key={z} value={z}>{z}</option>)}</select></label>
      </div>
      <ul className="space-y-2">
        {[from, ...targets].map((z, i) => {
          const h = hour(z), night = h < 7 || h >= 22, work = h >= 9 && h < 18;
          return (
            <li key={z + i} className={`flex items-center gap-3 rounded-[12px] border-[1.5px] border-ink p-3 ${i === 0 ? "bg-[#FCE3D6] text-[#1A1915]" : "bg-chalk"}`}>
              <span aria-hidden className="text-xl">{night ? "🌙" : work ? "💼" : "☀️"}</span>
              <div className="min-w-0 flex-1">
                <div className="font-semibold">{city(z)} <span className="text-sm font-normal opacity-70">{instant ? offsetText(offsetMinutes(z, instant)) : ""}</span></div>
                <div className="text-sm opacity-70">{z}</div>
              </div>
              <div className="font-display text-xl font-bold tabular-nums">{fmt(z)}</div>
              {i > 0 && <button type="button" aria-label={tr ? "Kaldır" : "Remove"} onClick={() => setTargets((t) => t.filter((x) => x !== z))} className="rounded-full border-[1.5px] border-ink px-2.5 py-0.5">×</button>}
            </li>
          );
        })}
      </ul>
      <div className="flex flex-wrap items-end gap-2">
        <label className="min-w-0 flex-1 text-sm font-medium">{tr ? "Şehir / saat dilimi ekle" : "Add a city / time zone"}<select value={add} onChange={(e) => setAdd(e.currentTarget.value)} className={sel}>{zones.map((z) => <option key={z} value={z}>{z}</option>)}</select></label>
        <button type="button" onClick={() => setTargets((t) => (t.includes(add) || add === from ? t : [...t, add]))} className="rounded-full bg-ink px-4 py-2 text-sm font-medium text-paper">+ {tr ? "Ekle" : "Add"}</button>
        <CopyButton text={summary} />
      </div>
      <p className="text-graphite text-sm">{tr ? "Yaz saati geçişleri tarayıcının saat dilimi veritabanıyla otomatik hesaplanır. 💼 mesai saati, 🌙 gece." : "Daylight-saving changes come from the browser's time-zone database. 💼 working hours, 🌙 night."}</p>
    </div>
  );
}
