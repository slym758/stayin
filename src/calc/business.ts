import { fmt, money, n, pct, s, t, type Calc, type Locale } from "./types";

const CUR = { tr: "₺", en: "$" };
const amt = (key: string, tr: string, en: string, d: number) => ({ key, kind: "number" as const, label: { tr, en }, default: d, min: 0, unit: CUR });
const num = (key: string, tr: string, en: string, d: number) => ({ key, kind: "number" as const, label: { tr, en }, default: d, min: 0 });
const per = (key: string, tr: string, en: string, d: number) => ({ key, kind: "number" as const, label: { tr, en }, default: d, step: 0.01, unit: "%" });
const m = (x: number, l: Locale) => `${money(x, l)} ${CUR[l]}`;

export const CALCS = {
  "profit-margin": {
    fields: [amt("cost", "Maliyet", "Cost", 750), amt("price", "Satış fiyatı", "Selling price", 1000)],
    compute: (v, l) => {
      const c = n(v, "cost"), p = n(v, "price");
      return { main: [[t(l, "Kâr marjı", "Profit margin"), pct(((p - c) / p) * 100, l)], [t(l, "Kâr", "Profit"), m(p - c, l)]], rows: [[t(l, "Kâr oranı (markup)", "Markup"), pct(((p - c) / c) * 100, l)]], note: t(l, "Marj kârın satış fiyatına, kâr oranı (markup) maliyete oranıdır; ikisi sık karıştırılır.", "Margin is profit over price; markup is profit over cost. They are often confused.") };
    },
  },
  "markup-calculator": {
    fields: [amt("cost", "Maliyet", "Cost", 750), per("mk", "Kâr oranı (markup)", "Markup", 40), per("vat", "KDV", "Sales tax / VAT", 20)],
    compute: (v, l) => {
      const p = n(v, "cost") * (1 + n(v, "mk") / 100);
      return { main: [[t(l, "Satış fiyatı (vergisiz)", "Price (before tax)"), m(p, l)], [t(l, "Vergili fiyat", "Price incl. tax"), m(p * (1 + n(v, "vat") / 100), l)]], rows: [[t(l, "Kâr", "Profit"), m(p - n(v, "cost"), l)], [t(l, "Kâr marjı", "Margin"), pct(((p - n(v, "cost")) / p) * 100, l)]] };
    },
  },
  "break-even-calculator": {
    fields: [amt("fixed", "Aylık sabit gider", "Fixed costs per month", 60000), amt("price", "Birim satış fiyatı", "Price per unit", 250), amt("var", "Birim değişken maliyet", "Variable cost per unit", 130)],
    compute: (v, l) => {
      const cm = n(v, "price") - n(v, "var");
      if (cm <= 0) return { error: t(l, "Satış fiyatı birim maliyetten yüksek olmalı.", "Price must be above the variable cost.") };
      const units = n(v, "fixed") / cm;
      return { main: [[t(l, "Başa baş adedi", "Break-even units"), fmt(Math.ceil(units), l, 0)], [t(l, "Başa baş cirosu", "Break-even revenue"), m(Math.ceil(units) * n(v, "price"), l)]], rows: [[t(l, "Birim katkı payı", "Contribution per unit"), m(cm, l)], [t(l, "Katkı payı oranı", "Contribution margin"), pct((cm / n(v, "price")) * 100, l)]] };
    },
  },
  "revenue-calculator": {
    fields: [num("units", "Satılan adet", "Units sold", 1200), amt("price", "Birim fiyat", "Price per unit", 85), per("disc", "Ortalama indirim", "Average discount", 5), per("ret", "İade oranı", "Return rate", 2)],
    compute: (v, l) => {
      const gross = n(v, "units") * n(v, "price");
      const net = gross * (1 - n(v, "disc") / 100) * (1 - n(v, "ret") / 100);
      return { main: [[t(l, "Net gelir", "Net revenue"), m(net, l)], [t(l, "Brüt gelir", "Gross revenue"), m(gross, l)]], rows: [[t(l, "İndirim + iade kaybı", "Lost to discounts & returns"), m(gross - net, l)]] };
    },
  },
  "commission-calculator": {
    fields: [amt("sales", "Satış tutarı", "Sales amount", 85000), per("rate", "Komisyon oranı", "Commission rate", 5), amt("base", "Sabit maaş", "Base salary", 0), amt("thr", "Komisyon eşiği", "Threshold before commission", 0)],
    compute: (v, l) => {
      const c = Math.max(0, n(v, "sales") - n(v, "thr")) * (n(v, "rate") / 100);
      return { main: [[t(l, "Komisyon", "Commission"), m(c, l)], [t(l, "Toplam kazanç", "Total pay"), m(c + n(v, "base"), l)]] };
    },
  },
  "roas-calculator": {
    fields: [amt("spend", "Reklam harcaması", "Ad spend", 10000), amt("rev", "Reklamdan gelen ciro", "Revenue from ads", 42000), per("margin", "Brüt kâr marjı", "Gross margin", 40)],
    compute: (v, l) => {
      const roas = n(v, "rev") / n(v, "spend");
      const be = 1 / (n(v, "margin") / 100);
      return { main: [["ROAS", `${fmt(roas, l)}×`], [t(l, "Reklam sonrası kâr", "Profit after ads"), m(n(v, "rev") * (n(v, "margin") / 100) - n(v, "spend"), l)]], rows: [[t(l, "Başa baş ROAS", "Break-even ROAS"), `${fmt(be, l)}×`], ["ACoS", pct((n(v, "spend") / n(v, "rev")) * 100, l)]], note: roas >= be ? t(l, "Reklamlar kârlı.", "Ads are profitable.") : t(l, "ROAS başa baş noktasının altında; reklamlar zarar ettiriyor.", "ROAS is below break-even; ads are losing money.") };
    },
  },
  "conversion-rate": {
    fields: [num("visits", "Ziyaretçi", "Visitors", 18000), num("conv", "Dönüşüm (satış, kayıt…)", "Conversions", 270), amt("value", "Ortalama sipariş değeri", "Average order value", 450)],
    compute: (v, l) => ({ main: [[t(l, "Dönüşüm oranı", "Conversion rate"), pct((n(v, "conv") / n(v, "visits")) * 100, l)], [t(l, "Ziyaretçi başına gelir", "Revenue per visitor"), m((n(v, "conv") * n(v, "value")) / n(v, "visits"), l)]], rows: [[t(l, "Toplam gelir", "Total revenue"), m(n(v, "conv") * n(v, "value"), l)], [t(l, "1 dönüşüm için ziyaretçi", "Visitors per conversion"), fmt(n(v, "visits") / n(v, "conv"), l, 1)]] }),
  },
  "ctr-calculator": {
    fields: [num("imp", "Gösterim", "Impressions", 50000), num("clicks", "Tıklama", "Clicks", 900)],
    compute: (v, l) => ({ main: [["CTR", pct((n(v, "clicks") / n(v, "imp")) * 100, l)]], rows: [[t(l, "1 tıklama için gösterim", "Impressions per click"), fmt(n(v, "imp") / n(v, "clicks"), l, 1)]] }),
  },
  "cpm-calculator": {
    fields: [{ key: "mode", kind: "choice", label: { tr: "Hesapla", en: "Solve for" }, default: "cpm", options: [{ value: "cpm", label: "CPM" }, { value: "cost", label: { tr: "Maliyet", en: "Cost" } }, { value: "imp", label: { tr: "Gösterim", en: "Impressions" } }] }, amt("cost", "Toplam maliyet", "Total cost", 2500), num("imp", "Gösterim", "Impressions", 400000), amt("cpm", "CPM (1000 gösterim)", "CPM (per 1000)", 6.25)],
    compute: (v, l) => {
      const mode = s(v, "mode");
      if (mode === "cost") return { main: [[t(l, "Toplam maliyet", "Total cost"), m((n(v, "cpm") * n(v, "imp")) / 1000, l)]] };
      if (mode === "imp") return { main: [[t(l, "Gösterim", "Impressions"), fmt((n(v, "cost") / n(v, "cpm")) * 1000, l, 0)]] };
      return { main: [["CPM", m((n(v, "cost") / n(v, "imp")) * 1000, l)]], rows: [[t(l, "Gösterim başına", "Per impression"), `${fmt(n(v, "cost") / n(v, "imp"), l, 5)} ${CUR[l]}`]] };
    },
  },
  "cpc-calculator": {
    fields: [amt("cost", "Toplam harcama", "Total spend", 3200), num("clicks", "Tıklama", "Clicks", 1450), num("conv", "Dönüşüm", "Conversions", 58)],
    compute: (v, l) => ({ main: [["CPC", m(n(v, "cost") / n(v, "clicks"), l)], ["CPA", n(v, "conv") > 0 ? m(n(v, "cost") / n(v, "conv"), l) : "—"]], rows: [[t(l, "Tıklamadan dönüşüm", "Click-to-conversion rate"), pct((n(v, "conv") / n(v, "clicks")) * 100, l)]] }),
  },
  "freelance-rate-calculator": {
    fields: [amt("income", "Hedef yıllık net gelir", "Target yearly income", 1200000), amt("costs", "Yıllık iş giderleri", "Yearly business costs", 120000), per("tax", "Vergi ve prim payı", "Tax & contributions", 25), num("hours", "Haftalık faturalanan saat", "Billable hours per week", 25), num("weeks", "Yıllık çalışma haftası", "Working weeks per year", 44)],
    compute: (v, l) => {
      const gross = (n(v, "income") + n(v, "costs")) / (1 - n(v, "tax") / 100);
      const h = n(v, "hours") * n(v, "weeks");
      return { main: [[t(l, "Saatlik ücret", "Hourly rate"), m(gross / h, l)], [t(l, "Günlük ücret (8 saat)", "Day rate (8h)"), m((gross / h) * 8, l)]], rows: [[t(l, "Gereken yıllık ciro", "Required yearly revenue"), m(gross, l)], [t(l, "Faturalanan saat / yıl", "Billable hours / year"), fmt(h, l, 0)], [t(l, "Aylık ciro", "Monthly revenue"), m(gross / 12, l)]] };
    },
  },
  "salary-calculator": {
    fields: [amt("pay", "Ücret", "Pay", 60000), { key: "per", kind: "choice", label: { tr: "Dönem", en: "Per" }, default: "month", options: [{ value: "hour", label: { tr: "Saat", en: "Hour" } }, { value: "day", label: { tr: "Gün", en: "Day" } }, { value: "week", label: { tr: "Hafta", en: "Week" } }, { value: "month", label: { tr: "Ay", en: "Month" } }, { value: "year", label: { tr: "Yıl", en: "Year" } }] }, num("hpd", "Günlük çalışma saati", "Hours per day", 8), num("dpw", "Haftalık iş günü", "Days per week", 5)],
    compute: (v, l) => {
      const hpw = n(v, "hpd") * n(v, "dpw");
      const perYear = { hour: hpw * 52, day: n(v, "dpw") * 52, week: 52, month: 12, year: 1 }[s(v, "per") as "hour"];
      const y = n(v, "pay") * perYear;
      return { main: [[t(l, "Yıllık", "Yearly"), m(y, l)], [t(l, "Aylık", "Monthly"), m(y / 12, l)]], rows: [[t(l, "Haftalık", "Weekly"), m(y / 52, l)], [t(l, "Günlük", "Daily"), m(y / 52 / n(v, "dpw"), l)], [t(l, "Saatlik", "Hourly"), m(y / 52 / hpw, l)]], note: t(l, "Brüt ücretler arasında dönem çevirisi yapar; vergi ve kesintiler dahil değildir.", "Converts gross pay between periods; taxes and deductions are not included.") };
    },
  },
} satisfies Record<string, Calc>;
