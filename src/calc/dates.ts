import { fmt, n, s, t, type Calc, type Locale } from "./types";

const date = (key: string, tr: string, en: string, d: string) => ({ key, kind: "date" as const, label: { tr, en }, default: d });
const DAY = 864e5;

/** Parse "2026-12-11 14:30", ISO, RFC dates, "11.12.2026" or a Unix timestamp (s or ms). */
export function parseAnyDate(input: string): number | null {
  const x = input.trim();
  if (!x) return null;
  if (/^-?\d{9,13}$/.test(x)) return x.length > 11 ? Number(x) : Number(x) * 1000;
  const tr = /^(\d{1,2})[./](\d{1,2})[./](\d{4})(?:[ T](\d{1,2}):(\d{2})(?::(\d{2}))?)?$/.exec(x);
  if (tr) return new Date(+tr[3], +tr[2] - 1, +tr[1], +(tr[4] ?? 0), +(tr[5] ?? 0), +(tr[6] ?? 0)).getTime();
  const ms = Date.parse(/^\d{4}-\d{2}-\d{2} \d/.test(x) ? x.replace(" ", "T") : x);
  return Number.isNaN(ms) ? null : ms;
}

/** "3 gün önce" / "in 2 hours" via Intl.RelativeTimeFormat. */
export function relative(ms: number, now: number, l: Locale): string {
  const d = (ms - now) / 1000, a = Math.abs(d);
  const [v, u]: [number, Intl.RelativeTimeFormatUnit] = a < 60 ? [d, "second"] : a < 3600 ? [d / 60, "minute"] : a < 86400 ? [d / 3600, "hour"] : a < 86400 * 30 ? [d / 86400, "day"] : a < 86400 * 365 ? [d / (86400 * 30.44), "month"] : [d / (86400 * 365.25), "year"];
  return new Intl.RelativeTimeFormat(l, { numeric: "auto" }).format(Math.round(v), u);
}

/** Parse YYYY-MM-DD as a UTC midnight so day arithmetic ignores DST. */
export const utc = (x: string) => { const [y, m, d] = x.split("-").map(Number); return Date.UTC(y, m - 1, d); };
const iso = (ms: number) => new Date(ms).toISOString().slice(0, 10);
const long = (ms: number, l: Locale) => new Intl.DateTimeFormat(l, { dateStyle: "full", timeZone: "UTC" }).format(ms);

/** Calendar difference in years, months and days. */
export function ymd(a: number, b: number) {
  if (b < a) [a, b] = [b, a];
  const A = new Date(a), B = new Date(b);
  const addMonths = (k: number) => {
    const y = A.getUTCFullYear(), m = A.getUTCMonth() + k;
    const last = new Date(Date.UTC(y, m + 1, 0)).getUTCDate();
    return Date.UTC(y, m, Math.min(A.getUTCDate(), last));
  };
  let months = (B.getUTCFullYear() - A.getUTCFullYear()) * 12 + B.getUTCMonth() - A.getUTCMonth();
  if (addMonths(months) > b) months--;
  return { y: Math.floor(months / 12), m: months % 12, d: Math.round((b - addMonths(months)) / DAY) };
}
export function isoWeek(ms: number) {
  const d = new Date(ms);
  const day = d.getUTCDay() || 7;
  d.setUTCDate(d.getUTCDate() + 4 - day);
  const y = d.getUTCFullYear();
  return { week: Math.ceil(((d.getTime() - Date.UTC(y, 0, 1)) / DAY + 1) / 7), year: y };
}

/** Fixed-date Turkish public holidays (religious holidays move every year and are not included). */
const TR_FIXED = ["01-01", "04-23", "05-01", "05-19", "07-15", "08-30", "10-29"];
export function workingDays(a: number, b: number, skipWeekend: boolean, holidays: Set<string>) {
  let count = 0, weekend = 0, hol = 0;
  const step = a <= b ? DAY : -DAY;
  for (let x = a; step > 0 ? x <= b : x >= b; x += step) {
    const d = new Date(x), wd = d.getUTCDay();
    if (skipWeekend && (wd === 0 || wd === 6)) { weekend++; continue; }
    if (holidays.has(iso(x)) || holidays.has(iso(x).slice(5))) { hol++; continue; }
    count++;
  }
  return { count, weekend, hol };
}
const parseHolidays = (txt: string) => new Set(txt.split(/[\s,;]+/).map((x) => x.trim()).filter((x) => /^(\d{4}-)?\d{2}-\d{2}$/.test(x)));

const plural = (x: number, l: Locale, tr: string, en: string) => `${fmt(x, l, 0)} ${l === "tr" ? tr : x === 1 ? en : en + "s"}`;
const ymdText = (r: { y: number; m: number; d: number }, l: Locale) => [r.y ? plural(r.y, l, "yıl", "year") : "", r.m ? plural(r.m, l, "ay", "month") : "", plural(r.d, l, "gün", "day")].filter(Boolean).join(" ");

export const CALCS = {
  "date-difference": {
    fields: [date("a", "Başlangıç", "Start date", "today"), date("b", "Bitiş", "End date", "today+100"), { key: "incl", kind: "toggle", label: { tr: "Bitiş gününü de say", en: "Include the end day" }, default: false }],
    compute: (v, l) => {
      const a = utc(s(v, "a")), b = utc(s(v, "b"));
      if (!Number.isFinite(a) || !Number.isFinite(b)) return { error: t(l, "İki tarih seç.", "Pick two dates.") };
      const days = Math.abs(b - a) / DAY + (v.incl ? 1 : 0);
      return { main: [[t(l, "Toplam gün", "Total days"), fmt(days, l, 0)], [t(l, "Yıl, ay, gün", "Years, months, days"), ymdText(ymd(a, b), l)]], rows: [[t(l, "Hafta", "Weeks"), `${fmt(Math.floor(days / 7), l, 0)} ${t(l, "hafta", "weeks")} ${days % 7} ${t(l, "gün", "days")}`], [t(l, "Saat", "Hours"), fmt(days * 24, l, 0)], [t(l, "Dakika", "Minutes"), fmt(days * 1440, l, 0)], [t(l, "İş günü (hafta sonu hariç)", "Weekdays"), fmt(workingDays(Math.min(a, b), Math.max(a, b) - (v.incl ? 0 : DAY), true, new Set()).count, l, 0)]] };
    },
  },
  "add-days": {
    fields: [date("a", "Başlangıç tarihi", "Start date", "today"), { key: "n", kind: "number", label: { tr: "Eklenecek (eksi için −)", en: "Amount to add (negative to subtract)" }, default: 90 }, { key: "unit", kind: "choice", label: { tr: "Birim", en: "Unit" }, default: "d", options: [{ value: "d", label: { tr: "Gün", en: "Days" } }, { value: "w", label: { tr: "Hafta", en: "Weeks" } }, { value: "m", label: { tr: "Ay", en: "Months" } }, { value: "y", label: { tr: "Yıl", en: "Years" } }, { value: "bd", label: { tr: "İş günü", en: "Business days" } }] }],
    compute: (v, l) => {
      const a = utc(s(v, "a")), k = Math.trunc(n(v, "n"));
      const d = new Date(a);
      const unit = s(v, "unit");
      if (unit === "d") d.setUTCDate(d.getUTCDate() + k);
      if (unit === "w") d.setUTCDate(d.getUTCDate() + 7 * k);
      if (unit === "m" || unit === "y") { const day = d.getUTCDate(); d.setUTCDate(1); d.setUTCMonth(d.getUTCMonth() + (unit === "m" ? k : 12 * k)); d.setUTCDate(Math.min(day, new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + 1, 0)).getUTCDate())); }
      if (unit === "bd") { let left = Math.abs(k); const st = Math.sign(k) || 1; while (left > 0) { d.setUTCDate(d.getUTCDate() + st); if (d.getUTCDay() % 6 !== 0) left--; } }
      return { main: [[t(l, "Sonuç tarihi", "Result date"), long(d.getTime(), l)], ["ISO", iso(d.getTime())]], rows: [[t(l, "Aradaki gün", "Days between"), fmt((d.getTime() - a) / DAY, l, 0)], [t(l, "ISO hafta", "ISO week"), String(isoWeek(d.getTime()).week)]] };
    },
  },
  "working-days": {
    fields: [date("a", "Başlangıç", "Start date", "today"), date("b", "Bitiş", "End date", "today+60"), { key: "tr", kind: "toggle", label: { tr: "Türkiye resmi tatillerini çıkar (sabit tarihli)", en: "Skip Turkish fixed-date public holidays" }, default: true }, { key: "hol", kind: "text", label: { tr: "Ek tatil günleri (YYYY-AA-GG, virgülle)", en: "Extra holidays (YYYY-MM-DD, comma separated)" }, default: "", mono: true }],
    compute: (v, l) => {
      const hol = parseHolidays(s(v, "hol"));
      if (v.tr) TR_FIXED.forEach((x) => hol.add(x));
      const r = workingDays(utc(s(v, "a")), utc(s(v, "b")), true, hol);
      return { main: [[t(l, "İş günü", "Working days"), fmt(r.count, l, 0)], [t(l, "İş saati (8 saat)", "Working hours (8h)"), fmt(r.count * 8, l, 0)]], rows: [[t(l, "Hafta sonu günleri", "Weekend days"), fmt(r.weekend, l, 0)], [t(l, "Tatile denk gelen", "Holidays on weekdays"), fmt(r.hol, l, 0)]], note: t(l, "Başlangıç ve bitiş günleri dahildir. Ramazan ve Kurban bayramı tarihleri her yıl değiştiği için ek tatil olarak girilmelidir.", "Start and end days are included. Add movable holidays as extra dates.") };
    },
  },
  "week-number": {
    fields: [date("a", "Tarih", "Date", "today")],
    compute: (v, l) => {
      const a = utc(s(v, "a")), w = isoWeek(a), d = new Date(a);
      const doy = Math.floor((a - Date.UTC(d.getUTCFullYear(), 0, 1)) / DAY) + 1;
      const mon = a - (((d.getUTCDay() || 7) - 1) * DAY);
      const leap = new Date(Date.UTC(d.getUTCFullYear(), 1, 29)).getUTCMonth() === 1;
      return { main: [[t(l, "ISO hafta", "ISO week"), `${w.week}`], [t(l, "Yılın günü", "Day of year"), `${doy} / ${leap ? 366 : 365}`]], rows: [[t(l, "Hafta", "Week"), `${iso(mon)} – ${iso(mon + 6 * DAY)}`], [t(l, "Gün", "Weekday"), new Intl.DateTimeFormat(l, { weekday: "long", timeZone: "UTC" }).format(a)], [t(l, "Çeyrek", "Quarter"), `Q${Math.floor(d.getUTCMonth() / 3) + 1}`], [t(l, "ISO hafta tarihi", "ISO week date"), `${w.year}-W${String(w.week).padStart(2, "0")}-${d.getUTCDay() || 7}`]] };
    },
  },
  "age-calculator": {
    fields: [date("b", "Doğum tarihi", "Date of birth", "1990-05-19"), date("a", "Hesaplanacak tarih", "Age on", "today")],
    compute: (v, l) => {
      const b = utc(s(v, "b")), a = utc(s(v, "a"));
      if (b > a) return { error: t(l, "Doğum tarihi bugünden sonra olamaz.", "Birth date can't be after the other date.") };
      const r = ymd(b, a), bd = new Date(b);
      let next = Date.UTC(new Date(a).getUTCFullYear(), bd.getUTCMonth(), bd.getUTCDate());
      if (next < a) next = Date.UTC(new Date(a).getUTCFullYear() + 1, bd.getUTCMonth(), bd.getUTCDate());
      return { main: [[t(l, "Yaş", "Age"), ymdText(r, l)], [t(l, "Sonraki doğum gününe", "Next birthday in"), next === a ? t(l, "Bugün! 🎂", "Today! 🎂") : plural((next - a) / DAY, l, "gün", "day")]], rows: [[t(l, "Toplam gün", "Total days"), fmt((a - b) / DAY, l, 0)], [t(l, "Toplam hafta", "Total weeks"), fmt(Math.floor((a - b) / DAY / 7), l, 0)], [t(l, "Toplam ay", "Total months"), fmt(r.y * 12 + r.m, l, 0)], [t(l, "Doğduğun gün", "Born on a"), new Intl.DateTimeFormat(l, { weekday: "long", timeZone: "UTC" }).format(b)]] };
    },
  },
  "time-calculator": {
    fields: [{ key: "a", kind: "text", label: { tr: "Süre 1 (sa:dk:sn)", en: "Duration 1 (h:mm:ss)" }, default: "2:45:30", mono: true }, { key: "op", kind: "choice", label: { tr: "İşlem", en: "Operation" }, default: "+", options: [{ value: "+", label: "+" }, { value: "-", label: "−" }] }, { key: "b", kind: "text", label: { tr: "Süre 2", en: "Duration 2" }, default: "1:30:45", mono: true }],
    compute: (v, l) => {
      const p = (x: string) => { const parts = x.trim().split(":").map(Number); if (parts.some((y) => !Number.isFinite(y))) throw new Error(); return parts.reverse().reduce((acc, y, i) => acc + y * 60 ** i, 0); };
      let sec: number;
      try { sec = s(v, "op") === "+" ? p(s(v, "a")) + p(s(v, "b")) : p(s(v, "a")) - p(s(v, "b")); } catch { return { error: t(l, "Süreleri 1:30:00 ya da 45:00 biçiminde yaz.", "Write durations like 1:30:00 or 45:00.") }; }
      const neg = sec < 0, x = Math.abs(sec);
      const hms = `${neg ? "−" : ""}${Math.floor(x / 3600)}:${String(Math.floor((x % 3600) / 60)).padStart(2, "0")}:${String(Math.round(x % 60)).padStart(2, "0")}`;
      return { main: [[t(l, "Sonuç", "Result"), hms]], rows: [[t(l, "Toplam saniye", "Total seconds"), fmt(sec, l, 0)], [t(l, "Toplam dakika", "Total minutes"), fmt(sec / 60, l, 2)], [t(l, "Ondalık saat", "Decimal hours"), fmt(sec / 3600, l, 4)]] };
    },
  },
  "duration-calculator": {
    fields: [date("da", "Başlangıç günü", "Start date", "today"), { key: "ta", kind: "time", label: { tr: "Başlangıç saati", en: "Start time" }, default: "09:00" }, date("db", "Bitiş günü", "End date", "today"), { key: "tb", kind: "time", label: { tr: "Bitiş saati", en: "End time" }, default: "17:30" }, { key: "brk", kind: "number", label: { tr: "Mola", en: "Break" }, default: 30, min: 0, unit: { tr: "dk", en: "min" } }],
    compute: (v, l) => {
      const at = (d: string, tm: string) => utc(d) + tm.split(":").map(Number).reduce((a, x, i) => a + x * (i ? 60e3 : 3600e3), 0);
      const ms = at(s(v, "db"), s(v, "tb")) - at(s(v, "da"), s(v, "ta")) - n(v, "brk") * 60e3;
      if (!Number.isFinite(ms) || ms < 0) return { error: t(l, "Bitiş başlangıçtan sonra olmalı.", "The end must be after the start.") };
      const h = Math.floor(ms / 3600e3), m = Math.round((ms % 3600e3) / 60e3);
      return { main: [[t(l, "Süre", "Duration"), `${h} ${t(l, "sa", "h")} ${m} ${t(l, "dk", "min")}`], [t(l, "Ondalık saat", "Decimal hours"), fmt(ms / 3600e3, l, 2)]], rows: [[t(l, "Toplam dakika", "Total minutes"), fmt(ms / 60e3, l, 0)]], note: t(l, "Mesai, fatura saatleri ya da vardiya süresi için kullanabilirsin.", "Handy for timesheets, billable hours or shift lengths.") };
    },
  },
  "date-format-converter": {
    fields: [{ key: "x", kind: "text", label: { tr: "Tarih, saat ya da Unix zamanı", en: "Date, time or Unix timestamp" }, default: "now", mono: true }],
    compute: (v, l) => {
      const raw = s(v, "x").trim();
      const now = Date.now();
      const ms = raw.toLowerCase() === "now" || raw === "" || raw.toLowerCase() === "şimdi" ? now : parseAnyDate(raw);
      if (ms === null) return { error: t(l, "Tarih anlaşılamadı. Örnek: 2026-12-11 14:30, 11.12.2026 ya da 1796900000", "Could not read the date. Example: 2026-12-11 14:30, 11/12/2026 or 1796900000") };
      const d = new Date(ms);
      const off = -d.getTimezoneOffset(), oh = String(Math.floor(Math.abs(off) / 60)).padStart(2, "0"), om = String(Math.abs(off) % 60).padStart(2, "0");
      const p2 = (x: number) => String(x).padStart(2, "0");
      const local = `${d.getFullYear()}-${p2(d.getMonth() + 1)}-${p2(d.getDate())}T${p2(d.getHours())}:${p2(d.getMinutes())}:${p2(d.getSeconds())}${off >= 0 ? "+" : "-"}${oh}:${om}`;
      return {
        main: [["ISO 8601", local], [t(l, "Göreli", "Relative"), relative(ms, now, l)]],
        rows: [
          ["ISO 8601 (UTC)", d.toISOString()],
          ["RFC 2822", d.toUTCString()],
          ["Unix (s)", String(Math.floor(ms / 1000))],
          ["Unix (ms)", String(ms)],
          [t(l, "Uzun biçim", "Long form"), new Intl.DateTimeFormat(l, { dateStyle: "full", timeStyle: "medium" }).format(d)],
          [t(l, "ISO hafta", "ISO week"), `${isoWeek(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate())).year}-W${p2(isoWeek(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate())).week)}`],
          [t(l, "Yılın günü", "Day of year"), String(Math.floor((Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) - Date.UTC(d.getFullYear(), 0, 1)) / DAY) + 1)],
        ],
      };
    },
  },
} satisfies Record<string, Calc>;
