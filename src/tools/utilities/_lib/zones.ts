/** Time-zone helpers built on Intl only (no tz database download). */

export const CITIES: [string, string, string][] = [
  ["Europe/Istanbul", "İstanbul", "Istanbul"], ["Europe/London", "Londra", "London"], ["Europe/Berlin", "Berlin", "Berlin"], ["Europe/Paris", "Paris", "Paris"],
  ["Europe/Moscow", "Moskova", "Moscow"], ["Asia/Dubai", "Dubai", "Dubai"], ["Asia/Kolkata", "Delhi", "Delhi"], ["Asia/Shanghai", "Şanghay", "Shanghai"],
  ["Asia/Tokyo", "Tokyo", "Tokyo"], ["Australia/Sydney", "Sidney", "Sydney"], ["Pacific/Auckland", "Auckland", "Auckland"], ["America/Sao_Paulo", "São Paulo", "São Paulo"],
  ["America/New_York", "New York", "New York"], ["America/Chicago", "Chicago", "Chicago"], ["America/Denver", "Denver", "Denver"], ["America/Los_Angeles", "Los Angeles", "Los Angeles"],
  ["Asia/Singapore", "Singapur", "Singapore"], ["Asia/Seoul", "Seul", "Seoul"], ["Africa/Cairo", "Kahire", "Cairo"], ["Europe/Amsterdam", "Amsterdam", "Amsterdam"],
  ["Asia/Baku", "Bakü", "Baku"], ["Asia/Tehran", "Tahran", "Tehran"], ["Asia/Riyadh", "Riyad", "Riyadh"], ["Europe/Athens", "Atina", "Athens"], ["UTC", "UTC", "UTC"],
];

export function allZones(): string[] {
  try { return Intl.supportedValuesOf("timeZone"); } catch { return CITIES.map((c) => c[0]); }
}

/** Offset of a zone from UTC in minutes at a given instant. */
export function offsetMinutes(zone: string, at: Date): number {
  const p = Object.fromEntries(new Intl.DateTimeFormat("en-US", { timeZone: zone, hourCycle: "h23", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", second: "2-digit" }).formatToParts(at).map((x) => [x.type, x.value]));
  const asUtc = Date.UTC(Number(p.year), Number(p.month) - 1, Number(p.day), Number(p.hour), Number(p.minute), Number(p.second));
  return Math.round((asUtc - Math.floor(at.getTime() / 1000) * 1000) / 60000);
}
export const offsetText = (min: number) => `UTC${min >= 0 ? "+" : "−"}${String(Math.floor(Math.abs(min) / 60)).padStart(2, "0")}:${String(Math.abs(min) % 60).padStart(2, "0")}`;

/** The instant at which the wall-clock time `local` ("YYYY-MM-DDTHH:mm") happens in `zone`. */
export function zonedToInstant(local: string, zone: string): Date {
  const [d, t] = local.split("T");
  const [y, mo, da] = d.split("-").map(Number), [h, mi] = (t ?? "00:00").split(":").map(Number);
  const guess = Date.UTC(y, mo - 1, da, h, mi);
  let ms = guess - offsetMinutes(zone, new Date(guess)) * 60000;
  ms = guess - offsetMinutes(zone, new Date(ms)) * 60000; // second pass settles DST edges
  return new Date(ms);
}
