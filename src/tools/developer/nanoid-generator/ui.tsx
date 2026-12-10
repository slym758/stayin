"use client";

import { useMemo, useState } from "react";
import { useI18n } from "@/i18n/client";
import { Output, TextInput } from "@/components/tool/Panels";
import { Choice, NumberField } from "@/components/tool/controls";

const SETS = {
  nanoid: "useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict",
  alnum: "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz",
  lower: "0123456789abcdefghijklmnopqrstuvwxyz",
  hex: "0123456789abcdef",
  numbers: "0123456789",
  nolook: "23456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz",
} as const;
type Set = keyof typeof SETS | "custom";

/** Unbiased random string: rejection sampling over crypto bytes. */
export function randomId(alphabet: string, size: number): string {
  const chars = [...alphabet];
  const n = chars.length;
  if (n < 2) return "";
  const mask = (2 << Math.log2(n - 1)) - 1;
  const step = Math.ceil((1.6 * mask * size) / n);
  let id = "";
  while (id.length < size) {
    const bytes = crypto.getRandomValues(new Uint8Array(step));
    for (let i = 0; i < step && id.length < size; i++) {
      const v = bytes[i] & mask;
      if (v < n) id += chars[v];
    }
  }
  return id;
}

export default function NanoidGenerator() {
  const { locale } = useI18n();
  const tr = locale === "tr";
  const [set, setSet] = useState<Set>("nanoid");
  const [custom, setCustom] = useState("ABCDEF123456");
  const [size, setSize] = useState(21);
  const [count, setCount] = useState(10);
  const [prefix, setPrefix] = useState("");
  const [seed, setSeed] = useState(0);
  const alphabet = set === "custom" ? [...new globalThis.Set([...custom])].join("") : SETS[set];
  // seed changes force a fresh batch on "Regenerate".
  const out = useMemo(() => (seed >= 0 ? Array.from({ length: count }, () => prefix + randomId(alphabet, size)).join("\n") : ""), [alphabet, size, count, prefix, seed]);
  const bits = size * Math.log2(Math.max(2, [...alphabet].length));

  return (
    <div className="space-y-4">
      <Choice<Set> label={tr ? "Karakter kümesi" : "Alphabet"} value={set} onChange={setSet} options={[
        { value: "nanoid", label: "URL-safe (A-Za-z0-9_-)" },
        { value: "alnum", label: tr ? "Harf + rakam" : "Alphanumeric" },
        { value: "lower", label: tr ? "Küçük harf + rakam" : "Lowercase + digits" },
        { value: "hex", label: "Hex" },
        { value: "numbers", label: tr ? "Yalnızca rakam" : "Digits only" },
        { value: "nolook", label: tr ? "Karışmayan (0/O, 1/l yok)" : "No look-alikes" },
        { value: "custom", label: tr ? "Özel" : "Custom" },
      ]} />
      {set === "custom" && <TextInput label={tr ? "Özel karakterler" : "Custom characters"} value={custom} onChange={setCustom} />}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        <NumberField label={tr ? "Uzunluk" : "Length"} value={size} min={4} max={128} onChange={setSize} />
        <NumberField label={tr ? "Adet" : "Count"} value={count} min={1} max={1000} onChange={setCount} />
        <TextInput label={tr ? "Ön ek (isteğe bağlı)" : "Prefix (optional)"} value={prefix} onChange={setPrefix} placeholder="usr_" />
      </div>
      <p className="text-graphite text-sm">
        {tr ? `Rastgelelik: ~${Math.round(bits)} bit.` : `Entropy: ~${Math.round(bits)} bits.`}{" "}
        {bits >= 120 ? (tr ? "UUID kadar güvenli; çakışma olasılığı yok denecek kadar az." : "As strong as a UUID; collisions are practically impossible.") : bits >= 64 ? (tr ? "Çoğu kimlik için yeterli." : "Enough for most IDs.") : (tr ? "Kısa; çok sayıda kimlikte çakışma olabilir." : "Short; collisions are possible at scale.")}
      </p>
      <button type="button" onClick={() => setSeed((x) => x + 1)} className="rounded-full bg-ink px-4 py-2 text-sm font-medium text-paper">{tr ? "Yeniden üret" : "Regenerate"}</button>
      <Output label={tr ? "Kimlikler" : "IDs"} value={out} rows={10} />
    </div>
  );
}
