const round2 = (n: number) => Math.round((n + Number.EPSILON) * 100) / 100;

/** "add": amount is net, "remove": amount already includes VAT. */
export function vat(amount: number, ratePct: number, mode: "add" | "remove") {
  const r = ratePct / 100;
  const net = mode === "add" ? amount : amount / (1 + r);
  const tax = net * r;
  return { net: round2(net), tax: round2(tax), gross: round2(net + tax) };
}

/** Accepts "1.234,56" (TR) and "1,234.56" (EN) and plain "1234.5". */
export function parseAmount(input: string): number {
  const s = input.replace(/[^\d.,-]/g, "");
  if (!s) return NaN;
  const lastComma = s.lastIndexOf(",");
  const lastDot = s.lastIndexOf(".");
  const decimal = lastComma > lastDot ? "," : ".";
  const thousands = decimal === "," ? /\./g : /,/g;
  // A single separator followed by exactly three digits is a thousands mark: "1.000" or "1,000".
  if ((lastComma === -1) !== (lastDot === -1) && /^-?[1-9]\d{0,2}([.,]\d{3})+$/.test(s)) return Number(s.replace(/[.,]/g, ""));
  return Number(s.replace(thousands, "").replace(",", "."));
}
