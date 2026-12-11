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
  "ltv-calculator": {
    fields: [amt("arpu", "Müşteri başına aylık gelir", "Monthly revenue per customer", 500), per("margin", "Brüt kâr marjı", "Gross margin", 70), per("churn", "Aylık kayıp oranı", "Monthly churn", 4), amt("cac", "Müşteri edinme maliyeti (CAC)", "Customer acquisition cost (CAC)", 3000)],
    compute: (v, l) => {
      const churn = n(v, "churn") / 100;
      if (churn <= 0) return { error: t(l, "Kayıp oranı sıfırdan büyük olmalı.", "Churn must be above zero.") };
      const life = 1 / churn, gm = (n(v, "arpu") * n(v, "margin")) / 100, ltv = gm * life, cac = n(v, "cac");
      return {
        main: [["LTV", m(ltv, l)], ["LTV : CAC", cac ? `${fmt(ltv / cac, l, 2)} : 1`: "—"]],
        rows: [[t(l, "Ortalama müşteri ömrü", "Average customer lifetime"), `${fmt(life, l, 1)} ${t(l, "ay", "months")}`], [t(l, "Aylık brüt kâr / müşteri", "Monthly gross profit / customer"), m(gm, l)], [t(l, "CAC geri dönüş süresi", "CAC payback"), gm ? `${fmt(cac / gm, l, 1)} ${t(l, "ay", "months")}` : "—"]],
        note: t(l, "Genel kabul: LTV:CAC oranı 3:1 ve üzeri sağlıklı, CAC 12 ayda geri dönmeli.", "Rule of thumb: an LTV:CAC of 3:1 or more is healthy and CAC should pay back within 12 months."),
      };
    },
  },
  "churn-rate": {
    fields: [num("start", "Dönem başı müşteri", "Customers at start", 1200), num("lost", "Kaybedilen müşteri", "Customers lost", 54), num("new", "Yeni müşteri", "New customers", 90)],
    compute: (v, l) => {
      const st = n(v, "start"), lost = n(v, "lost"), nw = n(v, "new");
      if (!st) return { error: t(l, "Dönem başı müşteri sayısını gir.", "Enter customers at the start.") };
      const c = lost / st, end = st - lost + nw;
      return {
        main: [[t(l, "Kayıp oranı (churn)", "Churn rate"), pct(c * 100, l)], [t(l, "Elde tutma", "Retention"), pct((1 - c) * 100, l)]],
        rows: [[t(l, "Dönem sonu müşteri", "Customers at end"), fmt(end, l, 0)], [t(l, "Net büyüme", "Net growth"), pct(((end - st) / st) * 100, l)], [t(l, "Yıllık kayıp (aylık ise)", "Annual churn (if monthly)"), pct((1 - (1 - c) ** 12) * 100, l)], [t(l, "Ortalama ömür", "Average lifetime"), c ? `${fmt(1 / c, l, 1)} ${t(l, "dönem", "periods")}` : "—"]],
      };
    },
  },
  "npv-calculator": {
    fields: [amt("inv", "İlk yatırım", "Initial investment", 100000), per("rate", "İskonto oranı", "Discount rate", 25), { key: "flows", kind: "text", label: { tr: "Yıllık nakit akışları (virgülle)", en: "Yearly cash flows (comma separated)" }, default: "30000, 40000, 50000, 60000", mono: true }],
    compute: (v, l) => {
      const flows = s(v, "flows").split(/[;,\s]+/).map((x) => Number(x.replace(/\./g, "").replace(",", "."))).filter((x) => Number.isFinite(x));
      if (!flows.length) return { error: t(l, "En az bir nakit akışı gir.", "Enter at least one cash flow.") };
      const r = n(v, "rate") / 100, inv = n(v, "inv");
      const npvAt = (rate: number) => -inv + flows.reduce((sum, c, i) => sum + c / (1 + rate) ** (i + 1), 0);
      let lo = -0.99, hi = 10, irr: number | null = null;
      if (npvAt(lo) * npvAt(hi) < 0) { for (let i = 0; i < 200; i++) { const mid = (lo + hi) / 2; if (npvAt(lo) * npvAt(mid) <= 0) hi = mid; else lo = mid; } irr = (lo + hi) / 2; }
      let cum = -inv, pay: number | null = null;
      flows.forEach((c, i) => { if (pay === null && cum + c >= 0) pay = i + (c ? -cum / c : 0); cum += c; });
      const raw = npvAt(r), npv = Math.abs(raw) < 0.005 ? 0 : raw; // avoid "-0.00"
      return {
        main: [[t(l, "Net bugünkü değer (NBD)", "Net present value (NPV)"), m(npv, l)], [t(l, "İç verim oranı (IRR)", "Internal rate of return (IRR)"), irr === null ? "—" : pct(irr * 100, l)]],
        rows: [[t(l, "Geri dönüş süresi", "Payback period"), pay === null ? t(l, "Dönmüyor", "Not reached") : `${fmt(pay, l, 2)} ${t(l, "yıl", "years")}`], [t(l, "Toplam nakit girişi", "Total inflows"), m(flows.reduce((a, b) => a + b, 0), l)], [t(l, "Karar", "Decision"), npv >= 0 ? t(l, "Kârlı (NBD ≥ 0)", "Worth it (NPV ≥ 0)") : t(l, "Kârsız (NBD < 0)", "Not worth it (NPV < 0)")]],
      };
    },
  },
  "depreciation-calculator": {
    fields: [amt("cost", "Varlık bedeli", "Asset cost", 500000), amt("salvage", "Hurda değeri", "Salvage value", 0), num("years", "Faydalı ömür (yıl)", "Useful life (years)", 5), { key: "method", kind: "choice", label: { tr: "Yöntem", en: "Method" }, default: "straight", options: [{ value: "straight", label: { tr: "Normal (doğrusal)", en: "Straight-line" } }, { value: "declining", label: { tr: "Azalan bakiyeler (2×)", en: "Declining balance (2×)" } }] }],
    compute: (v, l) => {
      const cost = n(v, "cost"), sal = n(v, "salvage"), y = Math.round(n(v, "years"));
      if (!y || y > 50) return { error: t(l, "Ömür 1–50 yıl olmalı.", "Life must be 1–50 years.") };
      const rows: [string, string][] = [];
      let book = cost;
      for (let i = 1; i <= y; i++) {
        let d = s(v, "method") === "straight" ? (cost - sal) / y : Math.min(book * (2 / y), book - sal);
        if (s(v, "method") !== "straight" && i === y) d = book - sal;
        book -= d;
        rows.push([`${i}. ${t(l, "yıl", "year")}`, `${m(d, l)} · ${t(l, "kalan", "book")} ${m(book, l)}`]);
      }
      return { main: [[t(l, "Yıllık oran", "Yearly rate"), pct((s(v, "method") === "straight" ? 1 / y : 2 / y) * 100, l)], [t(l, "Amortismana tabi tutar", "Depreciable amount"), m(cost - sal, l)]], rows, note: t(l, "Türkiye'de faydalı ömürler VUK amortisman listesinde belirlenir; azalan bakiyeler oranı normal oranın 2 katıdır ve %50'yi geçemez.", "Useful lives are set by local tax rules; declining balance uses twice the straight-line rate.") };
    },
  },
  "inventory-turnover": {
    fields: [amt("cogs", "Satılan malın maliyeti (dönem)", "Cost of goods sold (period)", 1200000), amt("open", "Dönem başı stok", "Opening inventory", 250000), amt("close", "Dönem sonu stok", "Closing inventory", 150000), num("days", "Dönem uzunluğu (gün)", "Period length (days)", 365)],
    compute: (v, l) => {
      const avg = (n(v, "open") + n(v, "close")) / 2;
      if (!avg) return { error: t(l, "Stok değerlerini gir.", "Enter inventory values.") };
      const turn = n(v, "cogs") / avg;
      return { main: [[t(l, "Stok devir hızı", "Inventory turnover"), `${fmt(turn, l, 2)}×`], [t(l, "Stokta kalma süresi", "Days in inventory"), `${fmt(n(v, "days") / turn, l, 1)} ${t(l, "gün", "days")}`]], rows: [[t(l, "Ortalama stok", "Average inventory"), m(avg, l)]], note: t(l, "Devir hızı yüksekse stok hızlı eriyor demektir; sektörden sektöre çok değişir.", "Higher turnover means stock sells faster; norms vary a lot by industry.") };
    },
  },
  "average-order-value": {
    fields: [amt("rev", "Toplam gelir", "Total revenue", 450000), num("orders", "Sipariş sayısı", "Number of orders", 1500), num("cust", "Müşteri sayısı (isteğe bağlı)", "Customers (optional)", 1100)],
    compute: (v, l) => {
      const o = n(v, "orders"), c = n(v, "cust");
      if (!o) return { error: t(l, "Sipariş sayısını gir.", "Enter the number of orders.") };
      return { main: [[t(l, "Ortalama sipariş değeri", "Average order value"), m(n(v, "rev") / o, l)]], rows: c ? [[t(l, "Müşteri başına gelir", "Revenue per customer"), m(n(v, "rev") / c, l)], [t(l, "Müşteri başına sipariş", "Orders per customer"), fmt(o / c, l, 2)]] : [] };
    },
  },
  "cac-calculator": {
    fields: [amt("mkt", "Pazarlama harcaması", "Marketing spend", 60000), amt("sales", "Satış ekibi maliyeti", "Sales team cost", 40000), num("new", "Kazanılan yeni müşteri", "New customers won", 250)],
    compute: (v, l) => {
      const c = n(v, "new"), total = n(v, "mkt") + n(v, "sales");
      if (!c) return { error: t(l, "Yeni müşteri sayısını gir.", "Enter new customers.") };
      return { main: [[t(l, "Müşteri edinme maliyeti (CAC)", "Customer acquisition cost (CAC)"), m(total / c, l)]], rows: [[t(l, "Toplam edinme harcaması", "Total acquisition spend"), m(total, l)], [t(l, "Yalnız pazarlama ile", "Marketing only"), m(n(v, "mkt") / c, l)]], note: t(l, "LTV:CAC oranını görmek için Müşteri yaşam boyu değeri aracını kullan.", "Use the Customer lifetime value tool to see your LTV:CAC ratio.") };
    },
  },
  "rent-increase": {
    fields: [amt("rent", "Mevcut kira", "Current rent", 20000), per("rate", "Artış oranı (ör. 12 aylık TÜFE ortalaması)", "Increase rate (e.g. 12-month CPI average)", 45)],
    compute: (v, l) => {
      const r = n(v, "rent"), x = n(v, "rate") / 100, nw = r * (1 + x);
      return {
        main: [[t(l, "Yeni kira", "New rent"), m(nw, l)], [t(l, "Aylık artış", "Monthly increase"), m(nw - r, l)]],
        rows: [[t(l, "Yıllık ek ödeme", "Extra per year"), m((nw - r) * 12, l)], [t(l, "Yeni yıllık toplam", "New yearly total"), m(nw * 12, l)]],
        note: t(l, "Konut kiralarında yasal üst sınır, kira döneminin bittiği aydan önceki 12 aylık TÜFE ortalamasıdır; güncel oranı TÜİK'in açıkladığı değerden al. Taraflar daha düşük bir artışta anlaşabilir.", "For housing in Turkey the legal cap is the 12-month average CPI before the renewal month; take the current figure from TÜİK. Parties may agree on less."),
      };
    },
  },
  "vat-withholding": {
    fields: [amt("base", "KDV hariç tutar", "Amount excl. VAT", 10000), per("vat", "KDV oranı", "VAT rate", 20), { key: "ratio", kind: "choice", label: { tr: "Tevkifat oranı", en: "Withholding ratio" }, default: "5", options: ["2", "3", "4", "5", "7", "9", "10"].map((x) => ({ value: x, label: `${x}/10` })) }],
    compute: (v, l) => {
      const base = n(v, "base"), vat = (base * n(v, "vat")) / 100, w = (vat * Number(s(v, "ratio"))) / 10;
      return {
        main: [[t(l, "Faturada tahsil edilecek", "Collected on invoice"), m(base + vat - w, l)], [t(l, "Tevkif edilen KDV", "Withheld VAT"), m(w, l)]],
        rows: [[t(l, "Toplam KDV", "Total VAT"), m(vat, l)], [t(l, "Satıcının beyan edeceği KDV", "VAT declared by seller"), m(vat - w, l)], [t(l, "Fatura toplamı (KDV dahil)", "Invoice total incl. VAT"), m(base + vat, l)]],
        note: t(l, "Tevkif edilen KDV'yi alıcı 2 No.lu KDV beyannamesiyle öder. Hangi işe hangi oranın uygulanacağı KDV Genel Uygulama Tebliği'nde belirlenir.", "The buyer pays the withheld VAT to the tax office. Which ratio applies to which service is set by Turkish VAT regulations."),
      };
    },
  },
  "withholding-tax": {
    fields: [{ key: "dir", kind: "choice", label: { tr: "Bilinen tutar", en: "Known amount" }, default: "net", options: [{ value: "net", label: { tr: "Net (eline geçen)", en: "Net (received)" } }, { value: "gross", label: { tr: "Brüt", en: "Gross" } }] }, amt("x", "Tutar", "Amount", 15000), per("rate", "Stopaj oranı", "Withholding rate", 20)],
    compute: (v, l) => {
      const r = n(v, "rate") / 100;
      if (r >= 1) return { error: t(l, "Oran %100'den küçük olmalı.", "Rate must be under 100%.") };
      const gross = s(v, "dir") === "net" ? n(v, "x") / (1 - r) : n(v, "x"), tax = gross * r;
      return {
        main: [[t(l, "Brüt tutar", "Gross amount"), m(gross, l)], [t(l, "Net tutar", "Net amount"), m(gross - tax, l)]],
        rows: [[t(l, "Stopaj (gelir vergisi kesintisi)", "Withholding tax"), m(tax, l)]],
        note: t(l, "Yaygın oranlar: işyeri kirası %20, serbest meslek %20, telif %17. Güncel oranları kontrol et.", "Common Turkish rates: commercial rent 20%, freelance services 20%, royalties 17%. Check current rates."),
      };
    },
  },
} satisfies Record<string, Calc>;
