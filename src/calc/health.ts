import { fmt, n, s, t, type Calc } from "./types";

const num = (key: string, tr: string, en: string, d: number, unit: string | { tr: string; en: string }) => ({ key, kind: "number" as const, label: { tr, en }, default: d, min: 0, unit });
const sex = { key: "sex", kind: "choice" as const, label: { tr: "Cinsiyet", en: "Sex" }, default: "f", options: [{ value: "f", label: { tr: "Kadın", en: "Female" } }, { value: "m", label: { tr: "Erkek", en: "Male" } }] };
const NOTE = { tr: "Bilgilendirme amaçlıdır; tıbbi tavsiye yerine geçmez.", en: "For information only; not medical advice." };

export const CALCS = {
  "bmi-calculator": {
    fields: [num("h", "Boy", "Height", 170, "cm"), num("w", "Kilo", "Weight", 68, "kg")],
    compute: (v, l) => {
      const h = n(v, "h") / 100, bmi = n(v, "w") / (h * h);
      const cat = bmi < 18.5 ? t(l, "Zayıf", "Underweight") : bmi < 25 ? t(l, "Normal", "Normal") : bmi < 30 ? t(l, "Fazla kilolu", "Overweight") : bmi < 35 ? t(l, "Obez (1. derece)", "Obese (class 1)") : bmi < 40 ? t(l, "Obez (2. derece)", "Obese (class 2)") : t(l, "Obez (3. derece)", "Obese (class 3)");
      return { main: [[t(l, "Vücut kitle indeksi", "BMI"), fmt(bmi, l, 1)], [t(l, "Sınıf", "Category"), cat]], rows: [[t(l, "Normal kilo aralığı", "Healthy weight range"), `${fmt(18.5 * h * h, l, 1)} – ${fmt(24.9 * h * h, l, 1)} kg`]], note: t(l, "BMI kas kütlesini, yaşı ve vücut yapısını hesaba katmaz. ", "BMI doesn't account for muscle, age or build. ") + NOTE[l] };
    },
  },
  "calorie-calculator": {
    fields: [sex, num("age", "Yaş", "Age", 32, { tr: "yıl", en: "years" }), num("h", "Boy", "Height", 170, "cm"), num("w", "Kilo", "Weight", 68, "kg"), { key: "act", kind: "choice", label: { tr: "Hareket düzeyi", en: "Activity" }, default: "1.375", options: [{ value: "1.2", label: { tr: "Hareketsiz", en: "Sedentary" } }, { value: "1.375", label: { tr: "Hafif (haftada 1–3)", en: "Light (1–3×/week)" } }, { value: "1.55", label: { tr: "Orta (3–5)", en: "Moderate (3–5×)" } }, { value: "1.725", label: { tr: "Yoğun (6–7)", en: "Active (6–7×)" } }, { value: "1.9", label: { tr: "Çok yoğun", en: "Very active" } }] }],
    compute: (v, l) => {
      const bmr = 10 * n(v, "w") + 6.25 * n(v, "h") - 5 * n(v, "age") + (s(v, "sex") === "m" ? 5 : -161);
      const tdee = bmr * Number(s(v, "act"));
      const k = (x: number) => `${fmt(x, l, 0)} kcal`;
      return { main: [[t(l, "Günlük kalori ihtiyacı", "Daily calories (maintain)"), k(tdee)], [t(l, "Bazal metabolizma", "Basal metabolic rate"), k(bmr)]], rows: [[t(l, "Yavaş kilo verme (−0,25 kg/hafta)", "Mild loss (−0.25 kg/week)"), k(tdee - 275)], [t(l, "Kilo verme (−0,5 kg/hafta)", "Weight loss (−0.5 kg/week)"), k(tdee - 550)], [t(l, "Kilo alma (+0,25 kg/hafta)", "Mild gain (+0.25 kg/week)"), k(tdee + 275)]], note: t(l, "Mifflin-St Jeor formülü kullanılır. ", "Uses the Mifflin-St Jeor equation. ") + NOTE[l] };
    },
  },
  "pace-calculator": {
    fields: [{ key: "mode", kind: "choice", label: { tr: "Hesapla", en: "Solve for" }, default: "pace", options: [{ value: "pace", label: { tr: "Tempo", en: "Pace" } }, { value: "time", label: { tr: "Süre", en: "Time" } }] }, num("km", "Mesafe", "Distance", 10, "km"), { key: "time", kind: "text", label: { tr: "Süre (sa:dk:sn)", en: "Time (h:mm:ss)" }, default: "0:52:30", mono: true }, { key: "pace", kind: "text", label: { tr: "Tempo (dk:sn / km)", en: "Pace (min:sec / km)" }, default: "5:15", mono: true }],
    compute: (v, l) => {
      const sec = (x: string) => x.trim().split(":").map(Number).reverse().reduce((a, y, i) => a + y * 60 ** i, 0);
      const hms = (x: number) => { const h = Math.floor(x / 3600), m = Math.floor((x % 3600) / 60), q = Math.round(x % 60); return `${h ? h + ":" : ""}${String(m).padStart(h ? 2 : 1, "0")}:${String(q).padStart(2, "0")}`; };
      const km = n(v, "km");
      const total = s(v, "mode") === "pace" ? sec(s(v, "time")) : sec(s(v, "pace")) * km;
      const p = total / km;
      if (!Number.isFinite(p) || p <= 0) return { error: t(l, "Mesafe ve süreyi kontrol et.", "Check the distance and time.") };
      return { main: [[t(l, "Tempo", "Pace"), `${hms(p)} /km`], [t(l, "Süre", "Time"), hms(total)]], rows: [[t(l, "Hız", "Speed"), `${fmt(3600 / p, l, 2)} ${t(l, "km/sa", "km/h")}`], [t(l, "Mil temposu", "Pace per mile"), `${hms(p * 1.609344)} /mi`], ["5 km", hms(p * 5)], ["10 km", hms(p * 10)], [t(l, "Yarı maraton", "Half marathon"), hms(p * 21.0975)], [t(l, "Maraton", "Marathon"), hms(p * 42.195)]] };
    },
  },
} satisfies Record<string, Calc>;
