"use client";

import { useState } from "react";
import { useI18n } from "@/i18n/client";
import { Choice, TextField } from "@/components/tool/controls";
import { CopyButton } from "@/components/ui/CopyButton";
import { parseAmount, vat } from "./vat";

const copy = {
  tr: { amount: "Tutar", mode: "Tutar", add: "KDV hariç (KDV ekle)", remove: "KDV dahil (KDV'yi ayır)", rate: "Oran", custom: "Diğer oran (%)", net: "KDV hariç", tax: "KDV", gross: "KDV dahil", invalid: "Geçerli bir tutar yaz", rates: [1, 10, 20] },
  en: { amount: "Amount", mode: "The amount is", add: "Net (add VAT)", remove: "Gross (take VAT out)", rate: "Rate", custom: "Other rate (%)", net: "Net", tax: "VAT", gross: "Gross", invalid: "Type a valid amount", rates: [5, 10, 19, 20, 21] },
};

export default function VatCalculator() {
  const { locale } = useI18n();
  const c = copy[locale];
  const [amount, setAmount] = useState("1000");
  const [mode, setMode] = useState<"add" | "remove">("add");
  const [rate, setRate] = useState<number>(20);
  const [custom, setCustom] = useState("");
  const value = parseAmount(amount);
  const pct = custom.trim() ? parseAmount(custom) : rate;
  const ok = Number.isFinite(value) && Number.isFinite(pct) && pct >= 0;
  const r = ok ? vat(value, pct, mode) : null;
  const money = (n: number) => n.toLocaleString(locale, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
      <div className="space-y-4">
        <TextField label={c.amount} value={amount} onChange={setAmount} mono />
        <Choice label={c.mode} value={mode} onChange={setMode} options={[{ value: "add", label: c.add }, { value: "remove", label: c.remove }]} />
        <Choice label={c.rate} value={custom.trim() ? -1 : rate} onChange={(v) => { setRate(v); setCustom(""); }} options={c.rates.map((v) => ({ value: v, label: `%${v}` }))} />
        <TextField label={c.custom} value={custom} placeholder="18" onChange={setCustom} mono />
      </div>
      <div>
        {!r ? (
          <p role="alert" className="text-danger">{c.invalid}</p>
        ) : (
          <dl className="bg-chalk border-ink divide-line divide-y rounded-[14px] border-[1.5px]" aria-live="polite">
            {([["net", r.net], ["tax", r.tax], ["gross", r.gross]] as const).map(([k, v]) => (
              <div key={k} className="flex items-center gap-3 p-4">
                <dt className="flex-1 text-sm font-medium">{c[k]}{k === "tax" && ` (%${pct})`}</dt>
                <dd className={`font-mono ${k === "gross" ? "text-2xl font-semibold" : "text-lg"}`}>{money(v)}</dd>
                <CopyButton text={money(v)} />
              </div>
            ))}
          </dl>
        )}
      </div>
    </div>
  );
}
