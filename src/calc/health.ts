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
  "water-intake": {
    fields: [num("kg", "Kilo", "Weight", 70, "kg"), num("min", "Günlük egzersiz", "Daily exercise", 30, { tr: "dk", en: "min" }), { key: "hot", kind: "toggle", label: { tr: "Sıcak hava / çok terleme", en: "Hot weather / heavy sweating" }, default: false }],
    compute: (v, l) => {
      const ml = n(v, "kg") * 33 + (n(v, "min") / 30) * 350 + (v.hot ? 500 : 0);
      return { main: [[t(l, "Günlük su", "Daily water"), `${fmt(ml / 1000, l, 1)} L`], [t(l, "Bardak (250 ml)", "Glasses (250 ml)"), fmt(Math.ceil(ml / 250), l, 0)]], rows: [[t(l, "Uyanıkken saatte", "Per waking hour"), `${fmt(ml / 16, l, 0)} ml`]], note: t(l, "Kilogram başına ~33 ml, her 30 dk egzersiz için +350 ml esas alınır; yiyeceklerden gelen su da sayılır. ", "Based on ~33 ml per kg plus 350 ml per 30 min of exercise; water from food counts too. ") + NOTE[l] };
    },
  },
  "ideal-weight": {
    fields: [num("cm", "Boy", "Height", 170, "cm"), sex],
    compute: (v, l) => {
      const inch = n(v, "cm") / 2.54 - 60, m = s(v, "sex") === "m", h = n(v, "cm") / 100;
      if (n(v, "cm") < 120) return { error: t(l, "Boyu santimetre olarak gir.", "Enter height in centimetres.") };
      const kg = (x: number) => `${fmt(x, l, 1)} kg`;
      const devine = (m ? 50 : 45.5) + 2.3 * inch, robinson = (m ? 52 : 49) + (m ? 1.9 : 1.7) * inch, miller = (m ? 56.2 : 53.1) + (m ? 1.41 : 1.36) * inch, hamwi = (m ? 48 : 45.5) + (m ? 2.7 : 2.2) * inch;
      return { main: [[t(l, "Ortalama ideal kilo", "Average ideal weight"), kg((devine + robinson + miller + hamwi) / 4)], [t(l, "Sağlıklı BMI aralığı", "Healthy BMI range"), `${fmt(18.5 * h * h, l, 1)} – ${fmt(24.9 * h * h, l, 1)} kg`]], rows: [["Devine", kg(devine)], ["Robinson", kg(robinson)], ["Miller", kg(miller)], ["Hamwi", kg(hamwi)]], note: t(l, "Formüller yalnızca boy ve cinsiyete dayanır; kas oranı ve vücut yapısı hesaba katılmaz. ", "The formulas use only height and sex, not muscle or build. ") + NOTE[l] };
    },
  },
  "body-fat": {
    fields: [sex, num("cm", "Boy", "Height", 170, "cm"), num("neck", "Boyun çevresi", "Neck", 34, "cm"), num("waist", "Bel çevresi (göbek hizası)", "Waist (at navel)", 78, "cm"), num("hip", "Kalça çevresi (yalnız kadın)", "Hip (women only)", 98, "cm"), num("kg", "Kilo", "Weight", 65, "kg")],
    compute: (v, l) => {
      const m = s(v, "sex") === "m", h = n(v, "cm"), nk = n(v, "neck"), w = n(v, "waist"), hp = n(v, "hip");
      const d = m ? w - nk : w + hp - nk;
      if (d <= 0 || !h) return { error: t(l, "Ölçüleri kontrol et: bel (ve kalça) boyundan büyük olmalı.", "Check measurements: waist (and hip) must exceed the neck.") };
      const bf = m ? 495 / (1.0324 - 0.19077 * Math.log10(d) + 0.15456 * Math.log10(h)) - 450 : 495 / (1.29579 - 0.35004 * Math.log10(d) + 0.221 * Math.log10(h)) - 450;
      const cats: [number, string, string][] = m ? [[6, "Temel yağ", "Essential"], [14, "Atletik", "Athletic"], [18, "Fit", "Fit"], [25, "Ortalama", "Average"], [Infinity, "Yüksek", "High"]] : [[14, "Temel yağ", "Essential"], [21, "Atletik", "Athletic"], [25, "Fit", "Fit"], [32, "Ortalama", "Average"], [Infinity, "Yüksek", "High"]];
      const c = cats.find(([x]) => bf < x)!;
      const fat = (n(v, "kg") * bf) / 100;
      return { main: [[t(l, "Vücut yağ oranı", "Body fat"), `%${fmt(bf, l, 1)}`.replace(/^%(.*)$/, l === "tr" ? "%$1" : "$1%")], [t(l, "Sınıf", "Category"), t(l, c[1], c[2])]], rows: [[t(l, "Yağ kütlesi", "Fat mass"), `${fmt(fat, l, 1)} kg`], [t(l, "Yağsız kütle", "Lean mass"), `${fmt(n(v, "kg") - fat, l, 1)} kg`]], note: t(l, "ABD Donanması (mezura) yöntemi; ±3–4 puan sapabilir. ", "US Navy tape method; may be off by 3–4 points. ") + NOTE[l] };
    },
  },
  "sleep-calculator": {
    fields: [{ key: "mode", kind: "choice", label: { tr: "Hesapla", en: "Solve for" }, default: "bed", options: [{ value: "bed", label: { tr: "Ne zaman yatmalıyım?", en: "When should I go to bed?" } }, { value: "wake", label: { tr: "Şimdi yatarsam ne zaman kalkmalıyım?", en: "If I sleep at this time, when to wake?" } }] }, { key: "time", kind: "time", label: { tr: "Kalkış ya da yatış saati", en: "Wake-up or bed time" }, default: "07:00" }, num("fall", "Uykuya dalma süresi", "Time to fall asleep", 15, { tr: "dk", en: "min" })],
    compute: (v, l) => {
      const [hh, mm] = s(v, "time").split(":").map(Number), base = hh * 60 + mm, fall = n(v, "fall"), bed = s(v, "mode") === "bed";
      const at = (x: number) => { const y = ((Math.round(x) % 1440) + 1440) % 1440; return `${String(Math.floor(y / 60)).padStart(2, "0")}:${String(y % 60).padStart(2, "0")}`; };
      const opts = [6, 5, 4, 3].map((c) => [c, bed ? base - c * 90 - fall : base + fall + c * 90] as const);
      return { main: [[t(l, bed ? "En iyi yatış saati" : "En iyi kalkış saati", bed ? "Best bedtime" : "Best wake-up time"), at(opts[bed ? 0 : 1][1])], [t(l, "Alternatif", "Alternative"), at(opts[bed ? 1 : 0][1])]], rows: opts.map(([c, x]) => [`${c} ${t(l, "döngü", "cycles")} · ${fmt(c * 1.5, l, 1)} ${t(l, "saat", "h")}`, at(x)]), note: t(l, "Bir uyku döngüsü ortalama 90 dakikadır; döngü sonunda uyanmak daha dinç hissettirir. ", "A sleep cycle averages 90 minutes; waking at the end of one feels easier. ") + NOTE[l] };
    },
  },
  "due-date-calculator": {
    fields: [{ key: "lmp", kind: "date", label: { tr: "Son adet döneminin ilk günü", en: "First day of last period" }, default: "today-30" }, num("cycle", "Döngü uzunluğu", "Cycle length", 28, { tr: "gün", en: "days" })],
    compute: (v, l) => {
      const [y, m, d] = s(v, "lmp").split("-").map(Number), DAY = 864e5;
      const lmp = Date.UTC(y, m - 1, d), adj = (n(v, "cycle") - 28) * DAY, due = lmp + 280 * DAY + adj;
      const now = new Date(), today = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
      const days = Math.floor((today - lmp - adj) / DAY), wk = Math.floor(days / 7);
      const f = (x: number) => new Intl.DateTimeFormat(l, { dateStyle: "long", timeZone: "UTC" }).format(x);
      const tri = wk < 14 ? t(l, "1. trimester", "1st trimester") : wk < 28 ? t(l, "2. trimester", "2nd trimester") : t(l, "3. trimester", "3rd trimester");
      return {
        main: [[t(l, "Tahmini doğum tarihi", "Estimated due date"), f(due)], [t(l, "Gebelik haftası", "Weeks pregnant"), days >= 0 && days < 300 ? `${wk} ${t(l, "hafta", "weeks")} ${days % 7} ${t(l, "gün", "days")} · ${tri}` : "—"]],
        rows: [[t(l, "Tahmini döllenme", "Estimated conception"), f(lmp + 14 * DAY + adj)], [t(l, "1. trimester sonu", "End of 1st trimester"), f(lmp + 13 * 7 * DAY + adj)], [t(l, "2. trimester sonu", "End of 2nd trimester"), f(lmp + 27 * 7 * DAY + adj)], [t(l, "Doğuma kalan", "Days to go"), due > today ? `${Math.round((due - today) / DAY)} ${t(l, "gün", "days")}` : "—"]],
        note: t(l, "Naegele kuralı (son adet + 280 gün) kullanılır; bebeklerin çoğu tahmini tarihten iki hafta önce ya da sonra doğar. ", "Uses Naegele's rule (last period + 280 days); most babies arrive within two weeks either side. ") + NOTE[l],
      };
    },
  },
} satisfies Record<string, Calc>;
