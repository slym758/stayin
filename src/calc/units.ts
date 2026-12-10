/** Unit tables: each unit is a factor to the base unit, or a pair of functions for affine scales (temperature). */

export type Unit = { id: string; tr: string; en: string; sym: string; f: number } | { id: string; tr: string; en: string; sym: string; to: (x: number) => number; from: (x: number) => number };
export interface Quantity { id: string; tr: string; en: string; units: Unit[]; def: [string, string]; common: string[] }

const u = (id: string, tr: string, en: string, sym: string, f: number): Unit => ({ id, tr, en, sym, f });

export const QUANTITIES: Record<string, Quantity> = {
  length: { id: "length", tr: "Uzunluk", en: "Length", def: ["cm", "in"], common: ["mm", "cm", "m", "km", "in", "ft", "yd", "mi"], units: [
    u("nm", "nanometre", "nanometre", "nm", 1e-9), u("um", "mikrometre", "micrometre", "µm", 1e-6), u("mm", "milimetre", "millimetre", "mm", 1e-3), u("cm", "santimetre", "centimetre", "cm", 1e-2), u("dm", "desimetre", "decimetre", "dm", 0.1), u("m", "metre", "metre", "m", 1), u("km", "kilometre", "kilometre", "km", 1e3),
    u("in", "inç", "inch", "in", 0.0254), u("ft", "fit", "foot", "ft", 0.3048), u("yd", "yarda", "yard", "yd", 0.9144), u("mi", "mil", "mile", "mi", 1609.344), u("nmi", "deniz mili", "nautical mile", "nmi", 1852), u("pt", "punto (tipografi)", "point (typography)", "pt", 0.0254 / 72), u("px", "piksel (96 dpi)", "pixel (96 dpi)", "px", 0.0254 / 96), u("au", "astronomik birim", "astronomical unit", "au", 149597870700), u("ly", "ışık yılı", "light year", "ly", 9460730472580800),
  ] },
  weight: { id: "weight", tr: "Ağırlık", en: "Weight", def: ["kg", "lb"], common: ["g", "kg", "t", "oz", "lb", "st"], units: [
    u("mg", "miligram", "milligram", "mg", 1e-6), u("g", "gram", "gram", "g", 1e-3), u("kg", "kilogram", "kilogram", "kg", 1), u("t", "ton", "tonne", "t", 1000), u("ct", "karat", "carat", "ct", 2e-4),
    u("oz", "ons", "ounce", "oz", 0.028349523125), u("lb", "libre (pound)", "pound", "lb", 0.45359237), u("st", "stone", "stone", "st", 6.35029318), u("ust", "kısa ton (ABD)", "short ton (US)", "US t", 907.18474), u("ozt", "troy ons (altın)", "troy ounce", "oz t", 0.0311034768),
  ] },
  temperature: { id: "temperature", tr: "Sıcaklık", en: "Temperature", def: ["c", "f"], common: ["c", "f", "k"], units: [
    { id: "c", tr: "Celsius", en: "Celsius", sym: "°C", to: (x) => x + 273.15, from: (k) => k - 273.15 },
    { id: "f", tr: "Fahrenheit", en: "Fahrenheit", sym: "°F", to: (x) => ((x - 32) * 5) / 9 + 273.15, from: (k) => ((k - 273.15) * 9) / 5 + 32 },
    { id: "k", tr: "Kelvin", en: "Kelvin", sym: "K", to: (x) => x, from: (k) => k },
    { id: "r", tr: "Rankine", en: "Rankine", sym: "°R", to: (x) => (x * 5) / 9, from: (k) => (k * 9) / 5 },
  ] },
  speed: { id: "speed", tr: "Hız", en: "Speed", def: ["kmh", "mph"], common: ["ms", "kmh", "mph", "kn"], units: [
    u("ms", "metre/saniye", "metres per second", "m/s", 1), u("kmh", "kilometre/saat", "kilometres per hour", "km/h", 1 / 3.6), u("mph", "mil/saat", "miles per hour", "mph", 0.44704), u("kn", "knot (deniz mili/saat)", "knot", "kn", 1852 / 3600), u("fts", "fit/saniye", "feet per second", "ft/s", 0.3048), u("mach", "mach (deniz seviyesi)", "mach (sea level)", "Ma", 340.29), u("c", "ışık hızı", "speed of light", "c", 299792458),
  ] },
  area: { id: "area", tr: "Alan", en: "Area", def: ["m2", "ft2"], common: ["m2", "km2", "ha", "donum", "ft2", "ac"], units: [
    u("mm2", "milimetrekare", "square millimetre", "mm²", 1e-6), u("cm2", "santimetrekare", "square centimetre", "cm²", 1e-4), u("m2", "metrekare", "square metre", "m²", 1), u("donum", "dönüm", "dönüm (1000 m²)", "dönüm", 1000), u("ha", "hektar", "hectare", "ha", 1e4), u("km2", "kilometrekare", "square kilometre", "km²", 1e6),
    u("in2", "inç kare", "square inch", "in²", 0.00064516), u("ft2", "fit kare", "square foot", "ft²", 0.09290304), u("yd2", "yarda kare", "square yard", "yd²", 0.83612736), u("ac", "akre (acre)", "acre", "ac", 4046.8564224), u("mi2", "mil kare", "square mile", "mi²", 2589988.110336),
  ] },
  volume: { id: "volume", tr: "Hacim", en: "Volume", def: ["l", "gal"], common: ["ml", "l", "m3", "tsp", "cup", "gal"], units: [
    u("ml", "mililitre", "millilitre", "ml", 1e-3), u("cl", "santilitre", "centilitre", "cl", 1e-2), u("l", "litre", "litre", "l", 1), u("m3", "metreküp", "cubic metre", "m³", 1000), u("cm3", "santimetreküp", "cubic centimetre", "cm³", 1e-3),
    u("tsp", "çay kaşığı", "teaspoon (US)", "tsp", 0.00492892159375), u("tbsp", "yemek kaşığı", "tablespoon (US)", "tbsp", 0.01478676478125), u("cup", "su bardağı (ABD)", "cup (US)", "cup", 0.2365882365), u("floz", "sıvı ons (ABD)", "fluid ounce (US)", "fl oz", 0.0295735295625), u("pt", "pint (ABD)", "pint (US)", "pt", 0.473176473), u("qt", "quart (ABD)", "quart (US)", "qt", 0.946352946), u("gal", "galon (ABD)", "gallon (US)", "gal", 3.785411784), u("ukgal", "galon (İngiliz)", "gallon (UK)", "UK gal", 4.54609), u("bbl", "varil (petrol)", "barrel (oil)", "bbl", 158.987294928), u("ft3", "fit küp", "cubic foot", "ft³", 28.316846592),
  ] },
  data: { id: "data", tr: "Veri boyutu", en: "Data size", def: ["MB", "MiB"], common: ["B", "KB", "MB", "GB", "TB", "KiB", "MiB", "GiB"], units: [
    u("bit", "bit", "bit", "bit", 1 / 8), u("B", "bayt", "byte", "B", 1), u("KB", "kilobayt (1000)", "kilobyte (1000)", "KB", 1e3), u("MB", "megabayt (1000²)", "megabyte (1000²)", "MB", 1e6), u("GB", "gigabayt (1000³)", "gigabyte (1000³)", "GB", 1e9), u("TB", "terabayt", "terabyte", "TB", 1e12), u("PB", "petabayt", "petabyte", "PB", 1e15),
    u("KiB", "kibibayt (1024)", "kibibyte (1024)", "KiB", 1024), u("MiB", "mebibayt (1024²)", "mebibyte (1024²)", "MiB", 1024 ** 2), u("GiB", "gibibayt (1024³)", "gibibyte (1024³)", "GiB", 1024 ** 3), u("TiB", "tebibayt", "tebibyte", "TiB", 1024 ** 4), u("Mbit", "megabit", "megabit", "Mb", 1e6 / 8), u("Gbit", "gigabit", "gigabit", "Gb", 1e9 / 8),
  ] },
  time: { id: "time", tr: "Zaman", en: "Time", def: ["h", "min"], common: ["s", "min", "h", "d", "wk", "yr"], units: [
    u("ms", "milisaniye", "millisecond", "ms", 1e-3), u("s", "saniye", "second", "s", 1), u("min", "dakika", "minute", "min", 60), u("h", "saat", "hour", "h", 3600), u("d", "gün", "day", "d", 86400), u("wk", "hafta", "week", "wk", 604800), u("mo", "ay (ortalama)", "month (average)", "mo", 2629746), u("yr", "yıl (365,2425 gün)", "year (365.2425 d)", "yr", 31556952),
  ] },
  pressure: { id: "pressure", tr: "Basınç", en: "Pressure", def: ["bar", "psi"], common: ["pa", "kpa", "bar", "psi", "atm"], units: [
    u("pa", "pascal", "pascal", "Pa", 1), u("kpa", "kilopascal", "kilopascal", "kPa", 1e3), u("mpa", "megapascal", "megapascal", "MPa", 1e6), u("bar", "bar", "bar", "bar", 1e5), u("mbar", "milibar", "millibar", "mbar", 100), u("psi", "psi", "psi", "psi", 6894.757293168), u("atm", "atmosfer", "atmosphere", "atm", 101325), u("mmhg", "milimetre cıva", "mmHg", "mmHg", 133.322387415),
  ] },
  energy: { id: "energy", tr: "Enerji", en: "Energy", def: ["kcal", "kj"], common: ["j", "kj", "kcal", "kwh"], units: [
    u("j", "joule", "joule", "J", 1), u("kj", "kilojoule", "kilojoule", "kJ", 1e3), u("cal", "kalori", "calorie", "cal", 4.184), u("kcal", "kilokalori", "kilocalorie", "kcal", 4184), u("wh", "watt-saat", "watt-hour", "Wh", 3600), u("kwh", "kilowatt-saat", "kilowatt-hour", "kWh", 3.6e6), u("btu", "BTU", "BTU", "BTU", 1055.05585262), u("ev", "elektronvolt", "electronvolt", "eV", 1.602176634e-19),
  ] },
};

export function convert(q: Quantity, x: number, from: string, to: string): number {
  const a = q.units.find((x) => x.id === from)!, b = q.units.find((x) => x.id === to)!;
  const base = "f" in a ? x * a.f : a.to(x);
  return "f" in b ? base / b.f : b.from(base);
}

/** Up to 10 significant digits, no exponent for everyday ranges. */
export function nice(x: number, locale: "tr" | "en"): string {
  if (!Number.isFinite(x)) return "—";
  const ax = Math.abs(x);
  if (ax !== 0 && (ax < 1e-6 || ax >= 1e15)) { const e = x.toExponential(6).replace("e", " × 10^").replace("+", ""); return locale === "tr" ? e.replace(".", ",") : e; }
  return x.toLocaleString(locale === "tr" ? "tr-TR" : "en-US", { maximumSignificantDigits: 10 });
}
