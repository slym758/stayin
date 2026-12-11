"use client";

import { useMemo, useState } from "react";
import { useI18n } from "@/i18n/client";
import { intBetween, sample, unit } from "@/core/random";
import { CopyButton } from "@/components/ui/CopyButton";
import { ErrorNote } from "@/components/tool/Panels";
import { Choice, Toggle } from "@/components/tool/controls";

const inp = "mt-1 w-full rounded-[14px] border border-ink bg-paper px-3 py-2 font-mono";

export default function RandomNumber() {
  const tr = useI18n().locale === "tr";
  const [min, setMin] = useState("1"), [max, setMax] = useState("100"), [count, setCount] = useState("1");
  const [unique, setUnique] = useState(true), [sorted, setSorted] = useState(false);
  const [kind, setKind] = useState<"int" | "dec">("int");
  const [dec, setDec] = useState("2");
  const [seed, setSeed] = useState(0);

  const res = useMemo(() => {
    void seed;
    const a = Number(min.replace(",", ".")), b = Number(max.replace(",", ".")), n = Math.floor(Number(count));
    if (!Number.isFinite(a) || !Number.isFinite(b)) return { error: tr ? "Geçerli bir aralık gir." : "Enter a valid range." };
    if (!(n >= 1 && n <= 10000)) return { error: tr ? "Adet 1 ile 10.000 arasında olmalı." : "Count must be 1 to 10,000." };
    const lo = Math.min(a, b), hi = Math.max(a, b);
    let out: number[];
    if (kind === "dec") {
      const d = Math.min(10, Math.max(0, Number(dec) || 0));
      out = Array.from({ length: n }, () => Number((lo + unit() * (hi - lo)).toFixed(d)));
    } else {
      const L = Math.ceil(lo), H = Math.floor(hi), span = H - L + 1;
      if (span < 1) return { error: tr ? "Aralıkta tam sayı yok." : "No integers in that range." };
      if (unique && n > span) return { error: tr ? `Bu aralıkta yalnızca ${span} farklı sayı var.` : `Only ${span} distinct numbers in that range.` };
      if (unique && span <= 100000) out = sample(Array.from({ length: span }, (_, i) => L + i), n);
      else if (unique) { const s = new Set<number>(); while (s.size < n) s.add(intBetween(L, H)); out = [...s]; }
      else out = Array.from({ length: n }, () => intBetween(L, H));
    }
    if (sorted) out.sort((x, y) => x - y);
    return { out };
  }, [min, max, count, unique, sorted, kind, dec, seed, tr]);

  const text = res.out?.map((x) => x.toLocaleString(tr ? "tr-TR" : "en-US", { useGrouping: false, maximumFractionDigits: 10 })).join(", ") ?? "";

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <label className="text-sm font-medium">{tr ? "En küçük" : "Min"}<input inputMode="decimal" value={min} onChange={(e) => setMin(e.currentTarget.value)} className={inp} /></label>
        <label className="text-sm font-medium">{tr ? "En büyük" : "Max"}<input inputMode="decimal" value={max} onChange={(e) => setMax(e.currentTarget.value)} className={inp} /></label>
        <label className="text-sm font-medium">{tr ? "Adet" : "How many"}<input inputMode="numeric" value={count} onChange={(e) => setCount(e.currentTarget.value)} className={inp} /></label>
        {kind === "dec" && <label className="text-sm font-medium">{tr ? "Ondalık basamak" : "Decimals"}<input inputMode="numeric" value={dec} onChange={(e) => setDec(e.currentTarget.value)} className={inp} /></label>}
      </div>
      <div className="flex flex-wrap items-end gap-x-6 gap-y-3">
        <Choice label={tr ? "Tür" : "Type"} value={kind} onChange={setKind} options={[{ value: "int", label: tr ? "Tam sayı" : "Integer" }, { value: "dec", label: tr ? "Ondalıklı" : "Decimal" }]} />
        {kind === "int" && <Toggle label={tr ? "Tekrarsız" : "No repeats"} checked={unique} onChange={setUnique} />}
        <Toggle label={tr ? "Sırala" : "Sort"} checked={sorted} onChange={setSorted} />
      </div>
      <button type="button" onClick={() => setSeed((s) => s + 1)} className="rounded-full bg-ink shadow-[0_10px_24px_-12px_rgba(0,0,0,.6)] px-6 py-2.5 font-semibold text-[var(--paper-solid)]">{tr ? "Yeniden üret" : "Generate again"}</button>
      {res.error ? <ErrorNote>{res.error}</ErrorNote> : (
        <section className="rounded-[18px] border border-ink hl p-4" aria-live="polite">
          <div className="mb-2 flex justify-end"><CopyButton text={text} compact /></div>
          <p className={`font-display font-bold break-words tabular-nums ${res.out!.length === 1 ? "text-center text-6xl" : "text-xl leading-relaxed"}`}>{text}</p>
        </section>
      )}
    </div>
  );
}
