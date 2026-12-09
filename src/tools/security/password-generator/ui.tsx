"use client";

import { useState } from "react";
import { RefreshCw } from "lucide-react";
import { useI18n } from "@/i18n/client";
import { Slider, Toggle } from "@/components/tool/controls";
import { Button } from "@/components/ui/Button";
import { CopyButton } from "@/components/ui/CopyButton";
import { entropyBits, generatePassword, type PasswordOptions } from "./password";

const copy = {
  tr: { length: "Uzunluk", lower: "Küçük harf", upper: "Büyük harf", digits: "Rakam", symbols: "Sembol", unambiguous: "Karışan karakterleri çıkar (0/O, 1/l)", strength: "Güç", weak: "Zayıf", fair: "İdare eder", strong: "Güçlü", great: "Çok güçlü" },
  en: { length: "Length", lower: "Lowercase", upper: "Uppercase", digits: "Digits", symbols: "Symbols", unambiguous: "Skip look-alikes (0/O, 1/l)", strength: "Strength", weak: "Weak", fair: "Fair", strong: "Strong", great: "Very strong" },
};

export default function PasswordGenerator() {
  const { t, locale } = useI18n();
  const c = copy[locale];
  const [o, setO] = useState<PasswordOptions>({ length: 20, lower: true, upper: true, digits: true, symbols: true, unambiguous: false });
  const [pw, setPw] = useState(() => generatePassword(o));
  const update = (next: PasswordOptions) => {
    setO(next);
    setPw(generatePassword(next));
  };
  const bits = entropyBits(o);
  const level = bits < 50 ? "weak" : bits < 80 ? "fair" : bits < 110 ? "strong" : "great";
  const color = { weak: "bg-danger", fair: "bg-orange", strong: "bg-ok", great: "bg-ok" }[level];
  return (
    <div className="mx-auto max-w-2xl space-y-5">
      <div className="bg-chalk border-ink rounded-[14px] border-[1.5px] p-4">
        <output suppressHydrationWarning aria-live="polite" className="block font-mono text-xl break-all sm:text-2xl">{pw}</output>
        <div className="mt-3 flex items-center gap-3 text-sm">
          <div className="bg-line h-2 flex-1 overflow-hidden rounded-full"><div className={`${color} h-full`} style={{ width: `${Math.min(100, (bits / 128) * 100)}%` }} /></div>
          <span><span className="font-medium">{c[level]}</span> · {bits} bit</span>
        </div>
      </div>
      <div className="flex gap-2">
        <Button variant="primary" onClick={() => setPw(generatePassword(o))}><RefreshCw size={16} aria-hidden="true" />{t.common.generate}</Button>
        <CopyButton text={pw} />
      </div>
      <Slider label={c.length} value={o.length} min={6} max={64} onChange={(length) => update({ ...o, length })} />
      <div className="grid gap-1 sm:grid-cols-2">
        {(["lower", "upper", "digits", "symbols", "unambiguous"] as const).map((k) => (
          <Toggle key={k} label={c[k]} checked={o[k]} onChange={(v) => update({ ...o, [k]: v })} />
        ))}
      </div>
    </div>
  );
}
