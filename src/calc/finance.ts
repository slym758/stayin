import { fmt, money, n, pct, s, t, type Calc, type Locale } from "./types";

const CUR = { tr: "₺", en: "$" };
const amount = (key: string, tr: string, en: string, d: number) => ({ key, kind: "number" as const, label: { tr, en }, default: d, min: 0, unit: CUR });
const rate = (key: string, tr: string, en: string, d: number) => ({ key, kind: "number" as const, label: { tr, en }, default: d, step: 0.01, unit: "%" });
const years = (key: string, d: number) => ({ key, kind: "number" as const, label: { tr: "Süre", en: "Term" }, default: d, min: 0, unit: { tr: "yıl", en: "years" } });
const FREQ = [
  { value: "1", label: { tr: "Yıllık", en: "Yearly" } },
  { value: "4", label: { tr: "3 ayda bir", en: "Quarterly" } },
  { value: "12", label: { tr: "Aylık", en: "Monthly" } },
  { value: "365", label: { tr: "Günlük", en: "Daily" } },
];
const m = (x: number, l: Locale) => `${money(x, l)} ${CUR[l]}`;

/** Monthly payment of an amortising loan. */
export function payment(principal: number, annualRatePct: number, months: number): number {
  const r = annualRatePct / 100 / 12;
  if (months <= 0) return NaN;
  return r === 0 ? principal / months : (principal * r) / (1 - (1 + r) ** -months);
}

function schedule(principal: number, ratePct: number, months: number, l: Locale, monthlyRate = false) {
  const r = monthlyRate ? ratePct / 100 : ratePct / 100 / 12;
  const pay = r === 0 ? principal / months : (principal * r) / (1 - (1 + r) ** -months);
  let bal = principal, interest = 0;
  const rows: string[][] = [];
  for (let i = 1; i <= months; i++) {
    const int = bal * r;
    const pr = pay - int;
    bal = Math.max(0, bal - pr);
    interest += int;
    if (months <= 120 || i <= 12 || i % 12 === 0 || i === months) rows.push([String(i), money(pay, l), money(pr, l), money(int, l), money(bal, l)]);
  }
  return { pay, interest, rows, head: [t(l, "Ay", "Month"), t(l, "Taksit", "Payment"), t(l, "Anapara", "Principal"), t(l, "Faiz", "Interest"), t(l, "Kalan", "Balance")] };
}

export const CALCS = {
  "compound-interest": {
    fields: [amount("p", "Başlangıç tutarı", "Initial amount", 10000), amount("c", "Aylık ek yatırım", "Monthly contribution", 1000), rate("r", "Yıllık getiri", "Annual return", 30), years("y", 5), { key: "f", kind: "choice", label: { tr: "Bileşik dönem", en: "Compounding" }, default: "12", options: FREQ }],
    compute: (v, l) => {
      const P = n(v, "p"), C = n(v, "c"), r = n(v, "r") / 100, Y = n(v, "y"), f = Number(s(v, "f"));
      let bal = P, paid = P;
      const rows: string[][] = [];
      for (let mo = 1; mo <= Math.round(Y * 12); mo++) {
        bal = bal * (1 + r / f) ** (f / 12) + C;
        paid += C;
        if (mo % 12 === 0) rows.push([String(mo / 12), m(paid, l), m(bal - paid, l), m(bal, l)]);
      }
      return { main: [[t(l, "Son bakiye", "Final balance"), m(bal, l)], [t(l, "Toplam getiri", "Total interest"), m(bal - paid, l)]], rows: [[t(l, "Yatırılan toplam", "Total contributed"), m(paid, l)], [t(l, "Getiri / yatırılan", "Return on contributions"), pct(((bal - paid) / paid) * 100, l)]], table: { head: [t(l, "Yıl", "Year"), t(l, "Yatırılan", "Contributed"), t(l, "Getiri", "Interest"), t(l, "Bakiye", "Balance")], rows } };
    },
  },
  "simple-interest": {
    fields: [amount("p", "Anapara", "Principal", 50000), rate("r", "Yıllık faiz", "Annual rate", 45), { key: "d", kind: "number", label: { tr: "Süre", en: "Term" }, default: 32, min: 0, unit: { tr: "gün", en: "days" } }, rate("tax", "Stopaj (vergi)", "Withholding tax", 15)],
    compute: (v, l) => {
      const gross = (n(v, "p") * n(v, "r") * n(v, "d")) / 36500;
      const net = gross * (1 - n(v, "tax") / 100);
      return { main: [[t(l, "Net faiz", "Net interest"), m(net, l)], [t(l, "Vade sonu", "At maturity"), m(n(v, "p") + net, l)]], rows: [[t(l, "Brüt faiz", "Gross interest"), m(gross, l)], [t(l, "Vergi", "Tax"), m(gross - net, l)], [t(l, "Günlük net getiri", "Net per day"), m(net / n(v, "d"), l)]], note: t(l, "Mevduatta faiz basit hesaplanır: anapara × faiz × gün / 36500.", "Deposits use simple interest: principal × rate × days / 36500.") };
    },
  },
  "loan-calculator": {
    fields: [amount("p", "Kredi tutarı", "Loan amount", 250000), { key: "r", kind: "number", label: { tr: "Aylık faiz", en: "Monthly rate" }, default: 3.49, step: 0.01, unit: "%" }, { key: "mo", kind: "number", label: { tr: "Vade", en: "Term" }, default: 24, min: 1, unit: { tr: "ay", en: "months" } }, rate("tax", "Vergi (KKDF+BSMV, faize)", "Tax on interest", 30)],
    compute: (v, l) => {
      const rEff = n(v, "r") * (1 + n(v, "tax") / 100);
      const sc = schedule(n(v, "p"), rEff, n(v, "mo"), l, true);
      return { main: [[t(l, "Aylık taksit", "Monthly payment"), m(sc.pay, l)], [t(l, "Toplam geri ödeme", "Total repaid"), m(sc.pay * n(v, "mo"), l)]], rows: [[t(l, "Toplam faiz ve vergi", "Total interest & tax"), m(sc.interest, l)], [t(l, "Vergili aylık faiz", "Effective monthly rate"), pct(rEff, l)], [t(l, "Yıllık maliyet (bileşik)", "Annual cost (compound)"), pct(((1 + rEff / 100) ** 12 - 1) * 100, l)]], table: { head: sc.head, rows: sc.rows } };
    },
  },
  "mortgage-calculator": {
    fields: [amount("price", "Ev fiyatı", "Home price", 4000000), rate("down", "Peşinat", "Down payment", 20), rate("r", "Yıllık faiz", "Annual rate", 30), years("y", 10)],
    compute: (v, l) => {
      const loan = n(v, "price") * (1 - n(v, "down") / 100);
      const sc = schedule(loan, n(v, "r"), Math.round(n(v, "y") * 12), l);
      return { main: [[t(l, "Aylık taksit", "Monthly payment"), m(sc.pay, l)], [t(l, "Kredi tutarı", "Loan amount"), m(loan, l)]], rows: [[t(l, "Peşinat", "Down payment"), m(n(v, "price") - loan, l)], [t(l, "Toplam faiz", "Total interest"), m(sc.interest, l)], [t(l, "Toplam maliyet", "Total cost"), m(sc.interest + n(v, "price"), l)]], table: { head: sc.head, rows: sc.rows } };
    },
  },
  "sip-calculator": {
    fields: [amount("c", "Aylık yatırım", "Monthly investment", 5000), rate("r", "Beklenen yıllık getiri", "Expected annual return", 25), years("y", 10), rate("step", "Yıllık artış", "Yearly step-up", 0)],
    compute: (v, l) => {
      const r = n(v, "r") / 100 / 12;
      let bal = 0, paid = 0, c = n(v, "c");
      for (let mo = 1; mo <= Math.round(n(v, "y") * 12); mo++) {
        bal = (bal + c) * (1 + r);
        paid += c;
        if (mo % 12 === 0) c *= 1 + n(v, "step") / 100;
      }
      return { main: [[t(l, "Tahmini değer", "Estimated value"), m(bal, l)], [t(l, "Kazanç", "Gain"), m(bal - paid, l)]], rows: [[t(l, "Toplam yatırılan", "Total invested"), m(paid, l)], [t(l, "Kat", "Multiple"), `${fmt(bal / paid, l)}×`]] };
    },
  },
  "inflation-calculator": {
    fields: [amount("a", "Tutar", "Amount", 1000), rate("r", "Yıllık enflasyon", "Annual inflation", 40), years("y", 5)],
    compute: (v, l) => {
      const f = (1 + n(v, "r") / 100) ** n(v, "y");
      return { main: [[t(l, "Gelecekte aynı alım gücü", "Needed in future for same value"), m(n(v, "a") * f, l)], [t(l, "Bugünkü paranın gelecekteki değeri", "Today's money's future value"), m(n(v, "a") / f, l)]], rows: [[t(l, "Toplam fiyat artışı", "Total price rise"), pct((f - 1) * 100, l)], [t(l, "Alım gücü kaybı", "Purchasing power lost"), pct((1 - 1 / f) * 100, l)]] };
    },
  },
  "savings-goal": {
    fields: [amount("goal", "Hedef tutar", "Goal", 500000), amount("have", "Elde olan", "Already saved", 50000), rate("r", "Yıllık getiri", "Annual return", 20), years("y", 3)],
    compute: (v, l) => {
      const r = n(v, "r") / 100 / 12, N = Math.round(n(v, "y") * 12);
      const fvHave = n(v, "have") * (1 + r) ** N;
      const need = Math.max(0, n(v, "goal") - fvHave);
      const pmt = r === 0 ? need / N : (need * r) / ((1 + r) ** N - 1);
      return { main: [[t(l, "Aylık biriktirmen gereken", "Save per month"), m(pmt, l)]], rows: [[t(l, "Toplam yatıracağın", "You'll put in"), m(pmt * N + n(v, "have"), l)], [t(l, "Getiriden gelen", "From returns"), m(n(v, "goal") - pmt * N - n(v, "have"), l)]] };
    },
  },
  "rule-of-72": {
    fields: [rate("r", "Yıllık getiri / enflasyon", "Annual rate", 12)],
    compute: (v, l) => {
      const r = n(v, "r");
      const exact = Math.log(2) / Math.log(1 + r / 100);
      return { main: [[t(l, "İkiye katlanma (72 kuralı)", "Doubling time (rule of 72)"), `${fmt(72 / r, l, 1)} ${t(l, "yıl", "years")}`], [t(l, "Kesin süre", "Exact"), `${fmt(exact, l, 2)} ${t(l, "yıl", "years")}`]], rows: [[t(l, "Üçe katlanma", "Tripling"), `${fmt(Math.log(3) / Math.log(1 + r / 100), l, 1)} ${t(l, "yıl", "years")}`], [t(l, "70 kuralıyla", "Rule of 70"), `${fmt(70 / r, l, 1)} ${t(l, "yıl", "years")}`]] };
    },
  },
  "cagr-calculator": {
    fields: [amount("a", "Başlangıç değeri", "Start value", 100000), amount("b", "Bitiş değeri", "End value", 250000), years("y", 4)],
    compute: (v, l) => {
      const c = ((n(v, "b") / n(v, "a")) ** (1 / n(v, "y")) - 1) * 100;
      return { main: [["CAGR", pct(c, l)]], rows: [[t(l, "Toplam büyüme", "Total growth"), pct((n(v, "b") / n(v, "a") - 1) * 100, l)], [t(l, "Kat", "Multiple"), `${fmt(n(v, "b") / n(v, "a"), l)}×`]] };
    },
  },
  "roi-calculator": {
    fields: [amount("cost", "Yatırım maliyeti", "Amount invested", 20000), amount("ret", "Dönen tutar", "Amount returned", 26000), years("y", 2)],
    compute: (v, l) => {
      const roi = (n(v, "ret") - n(v, "cost")) / n(v, "cost");
      return { main: [["ROI", pct(roi * 100, l)], [t(l, "Kâr / zarar", "Gain / loss"), m(n(v, "ret") - n(v, "cost"), l)]], rows: [[t(l, "Yıllıklandırılmış ROI", "Annualised ROI"), n(v, "y") > 0 ? pct(((1 + roi) ** (1 / n(v, "y")) - 1) * 100, l) : "—"]] };
    },
  },
} satisfies Record<string, Calc>;
