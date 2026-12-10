/** Standard 5-field cron (minute hour day-of-month month day-of-week) with names, ranges, steps and @macros. */

export interface Cron {
  minute: Set<number>;
  hour: Set<number>;
  dom: Set<number>;
  month: Set<number>;
  dow: Set<number>;
  domStar: boolean;
  dowStar: boolean;
  fields: string[];
}

const MACROS: Record<string, string> = { "@yearly": "0 0 1 1 *", "@annually": "0 0 1 1 *", "@monthly": "0 0 1 * *", "@weekly": "0 0 * * 0", "@daily": "0 0 * * *", "@midnight": "0 0 * * *", "@hourly": "0 * * * *" };
const MON = ["jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct", "nov", "dec"];
const DAY = ["sun", "mon", "tue", "wed", "thu", "fri", "sat"];

function field(src: string, min: number, max: number, names: string[] = [], nameBase = 0): Set<number> {
  const out = new Set<number>();
  const num = (s: string) => {
    const i = names.indexOf(s.toLowerCase());
    const n = i >= 0 ? i + nameBase : Number(s);
    if (!Number.isInteger(n) || n < min || n > max + (max === 6 ? 1 : 0)) throw new Error(s);
    return max === 6 && n === 7 ? 0 : n;
  };
  for (const part of src.split(",")) {
    const [range, stepS] = part.split("/");
    const step = stepS === undefined ? 1 : Number(stepS);
    if (!Number.isInteger(step) || step < 1) throw new Error(part);
    let lo: number, hi: number;
    if (range === "*" || range === "?") { lo = min; hi = max; }
    else if (range.includes("-")) { const [a, b] = range.split("-"); lo = num(a); hi = num(b); if (hi < lo) throw new Error(part); }
    else { lo = num(range); hi = stepS === undefined ? lo : max; }
    for (let v = lo; v <= hi; v += step) out.add(v);
  }
  return out;
}

export function parseCron(expr: string): Cron {
  const raw = expr.trim().toLowerCase();
  const f = (MACROS[raw] ?? raw).split(/\s+/);
  if (f.length !== 5) throw new Error(`5 fields expected, got ${f.length}`);
  return {
    minute: field(f[0], 0, 59), hour: field(f[1], 0, 23), dom: field(f[2], 1, 31), month: field(f[3], 1, 12, MON, 1), dow: field(f[4], 0, 6, DAY, 0),
    domStar: f[2] === "*" || f[2] === "?", dowStar: f[4] === "*" || f[4] === "?", fields: f,
  };
}

const matchesDay = (c: Cron, d: Date) => {
  const dom = c.dom.has(d.getDate()), dow = c.dow.has(d.getDay());
  // Classic cron: when both day fields are restricted, either may match.
  if (!c.domStar && !c.dowStar) return dom || dow;
  return dom && dow;
};

/** Next run times after `from` (local time), searching up to ~5 years. */
export function nextRuns(c: Cron, from: Date, count = 10): Date[] {
  const out: Date[] = [];
  const d = new Date(from);
  d.setSeconds(0, 0);
  d.setMinutes(d.getMinutes() + 1);
  const limit = from.getTime() + 5 * 366 * 864e5;
  while (out.length < count && d.getTime() < limit) {
    if (!c.month.has(d.getMonth() + 1)) { d.setMonth(d.getMonth() + 1, 1); d.setHours(0, 0); continue; }
    if (!matchesDay(c, d)) { d.setDate(d.getDate() + 1); d.setHours(0, 0); continue; }
    if (!c.hour.has(d.getHours())) { d.setHours(d.getHours() + 1, 0); continue; }
    if (!c.minute.has(d.getMinutes())) { d.setMinutes(d.getMinutes() + 1); continue; }
    out.push(new Date(d));
    d.setMinutes(d.getMinutes() + 1);
  }
  return out;
}

const T = {
  tr: { every: "her", minute: "dakika", hour: "saat", at: "saat", on: "", and: "ve", day: "ayın", of: "", days: ["Pazar", "Pazartesi", "Salı", "Çarşamba", "Perşembe", "Cuma", "Cumartesi"], months: ["Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran", "Temmuz", "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık"] },
  en: { every: "every", minute: "minute", hour: "hour", at: "at", on: "on", and: "and", day: "day", of: "of", days: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"], months: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"] },
};

const list = (xs: string[], and: string) => (xs.length <= 1 ? xs.join("") : `${xs.slice(0, -1).join(", ")} ${and} ${xs[xs.length - 1]}`);
const pad = (n: number) => String(n).padStart(2, "0");

/** A plain-language sentence for the expression. */
export function describeCron(c: Cron, locale: "tr" | "en"): string {
  const t = T[locale];
  const tr = locale === "tr";
  const [fm, fh] = c.fields;
  const stepOf = (f: string) => f.match(/^\*\/(\d+)$/)?.[1];
  let time: string;
  if (c.minute.size === 60 && c.hour.size === 24) time = tr ? "her dakika" : "every minute";
  else if (stepOf(fm) && c.hour.size === 24) time = tr ? `her ${stepOf(fm)} dakikada bir` : `every ${stepOf(fm)} minutes`;
  else if (c.minute.size === 1 && c.hour.size === 24) time = tr ? `her saatin ${[...c.minute][0]}. dakikasında` : `at minute ${[...c.minute][0]} of every hour`;
  else if (c.minute.size === 1 && stepOf(fh)) time = tr ? `${stepOf(fh)} saatte bir, :${pad([...c.minute][0])}'de` : `every ${stepOf(fh)} hours at :${pad([...c.minute][0])}`;
  else if (c.minute.size * c.hour.size <= 12) time = (tr ? "saat " : "at ") + list([...c.hour].flatMap((h) => [...c.minute].map((m) => `${pad(h)}:${pad(m)}`)), t.and);
  else time = tr ? `${[...c.hour].length} farklı saatte, dakika ${list([...c.minute].map(String), t.and)}` : `at minute ${list([...c.minute].map(String), t.and)} past ${[...c.hour].length} different hours`;
  const parts = [time];
  if (!c.dowStar) {
    const ds = [...c.dow];
    const weekdays = ds.length === 5 && [1, 2, 3, 4, 5].every((d) => c.dow.has(d));
    parts.push(weekdays ? (tr ? "hafta içi her gün" : "on weekdays") : tr ? `${list(ds.map((d) => t.days[d]), t.and)} günleri` : `on ${list(ds.map((d) => t.days[d]), t.and)}`);
  }
  if (!c.domStar) parts.push(tr ? `ayın ${list([...c.dom].map(String), t.and)}. günü` : `on day ${list([...c.dom].map(String), t.and)} of the month`);
  if (c.month.size < 12) parts.push(tr ? `${list([...c.month].map((m) => t.months[m - 1]), t.and)} ayında` : `in ${list([...c.month].map((m) => t.months[m - 1]), t.and)}`);
  if (!c.domStar && !c.dowStar) parts.push(tr ? "(gün koşullarından biri yeterli)" : "(either day condition is enough)");
  const s = tr ? [...parts.slice(1), parts[0]].join(", ") : parts.join(", ");
  return s.charAt(0).toLocaleUpperCase(locale) + s.slice(1) + ".";
}
