"use client";

import { useMemo, useState } from "react";
import { useI18n } from "@/i18n/client";
import { below, pick } from "@/core/random";
import { CopyButton } from "@/components/ui/CopyButton";
import { Choice, Slider, Toggle } from "@/components/tool/controls";
import { Stats } from "@/components/tool/Panels";
import { WORDS } from "./words";

const SEPS = [["-", "-"], [" ", "␣"], [".", "."], ["_", "_"], ["", "∅"]] as const;

export default function PassphraseGenerator() {
  const { locale } = useI18n();
  const tr = locale === "tr";
  const [lang, setLang] = useState<"tr" | "en">(locale);
  const [n, setN] = useState(6);
  const [sep, setSep] = useState("-");
  const [cap, setCap] = useState(true);
  const [digit, setDigit] = useState(true);
  const [seed, setSeed] = useState(0);
  const list = WORDS[lang];

  const { phrases, bits } = useMemo(() => {
    void seed;
    const one = () => {
      const w = Array.from({ length: n }, () => pick(list)).map((x) => (cap ? x.charAt(0).toLocaleUpperCase(lang) + x.slice(1) : x));
      if (digit) { const i = below(w.length); w[i] += String(below(10)); }
      return w.join(sep);
    };
    const b = n * Math.log2(list.length) + (digit ? Math.log2(10 * n) : 0);
    return { phrases: Array.from({ length: 5 }, one), bits: b };
  }, [n, sep, cap, digit, list, lang, seed]);

  const level = bits >= 80 ? (tr ? "Çok güçlü" : "Very strong") : bits >= 60 ? (tr ? "Güçlü" : "Strong") : bits >= 45 ? (tr ? "Orta" : "Fair") : (tr ? "Zayıf" : "Weak");

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-end gap-x-6 gap-y-3">
        <Choice label={tr ? "Kelime dili" : "Word language"} value={lang} onChange={setLang} options={[{ value: "tr", label: "Türkçe" }, { value: "en", label: "English" }]} />
        <Choice label={tr ? "Ayraç" : "Separator"} value={sep} onChange={setSep} options={SEPS.map(([v, l]) => ({ value: v, label: l }))} />
      </div>
      <Slider label={tr ? "Kelime sayısı" : "Words"} value={n} min={3} max={12} onChange={setN} />
      <div className="flex flex-wrap gap-x-6 gap-y-2">
        <Toggle label={tr ? "Baş harfleri büyük" : "Capitalize"} checked={cap} onChange={setCap} />
        <Toggle label={tr ? "Bir rakam ekle" : "Add a digit"} checked={digit} onChange={setDigit} />
      </div>
      <Stats items={[[tr ? "Entropi" : "Entropy", `≈ ${Math.round(bits)} bit`], [tr ? "Güç" : "Strength", level], [tr ? "Kelime havuzu" : "Word pool", String(list.length)]]} />
      <div className="flex gap-2">
        <button type="button" onClick={() => setSeed((s) => s + 1)} className="rounded-full bg-ink shadow-[0_10px_24px_-12px_rgba(0,0,0,.6)] px-6 py-2.5 font-semibold text-[var(--paper-solid)]">{tr ? "Yeniden üret" : "Regenerate"}</button>
      </div>
      <ul className="space-y-2" aria-live="polite">
        {phrases.map((p, i) => <li key={i} className={`flex items-center gap-2 rounded-[14px] border border-ink px-3 py-2.5 ${i === 0 ? "hl" : "bg-chalk"}`}><code className={`min-w-0 flex-1 font-mono break-all ${i === 0 ? "text-lg font-semibold" : "text-sm"}`}>{p}</code><CopyButton text={p} compact /></li>)}
      </ul>
      <p className="text-graphite text-sm">{tr ? "Kelimeler kriptografik rastgele üreteçle seçilir. Güç, saldırganın kelime listesini bildiği varsayımıyla hesaplanır; ana parola için 6 ya da daha fazla kelime önerilir." : "Words are chosen with the cryptographic random generator. Strength assumes the attacker knows the word list; use 6 or more words for a master password."}</p>
    </div>
  );
}
