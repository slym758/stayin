"use client";

import { useState } from "react";
import { useI18n } from "@/i18n/client";
import { Box, ErrorNote } from "@/components/tool/Panels";
import { CopyButton } from "@/components/ui/CopyButton";
import { NumberField } from "@/components/tool/controls";

const DIGITS = "0123456789abcdefghijklmnopqrstuvwxyz";
const B = BigInt;

/** Parse an integer of any base 2–36 into a BigInt (supports a leading minus, 0x/0b/0o prefixes and _ separators). */
export function parseBase(s: string, base: number): bigint | null {
  let t = s.trim().toLowerCase().replace(/[_\s]/g, "");
  const neg = t.startsWith("-");
  if (neg) t = t.slice(1);
  if ((base === 16 && t.startsWith("0x")) || (base === 2 && t.startsWith("0b")) || (base === 8 && t.startsWith("0o"))) t = t.slice(2);
  if (!t) return null;
  let n = B(0);
  for (const c of t) {
    const d = DIGITS.indexOf(c);
    if (d < 0 || d >= base) return null;
    n = n * B(base) + B(d);
  }
  return neg ? -n : n;
}
export const toBase = (n: bigint, base: number) => (n < B(0) ? "-" : "") + (n < B(0) ? -n : n).toString(base);

const group = (s: string, size: number) => s.replace(new RegExp(`\\B(?=(.{${size}})+$)`, "g"), " ");
const MAIN = [
  [2, { tr: "İkili (2)", en: "Binary (2)" }, 4],
  [8, { tr: "Sekizli (8)", en: "Octal (8)" }, 3],
  [10, { tr: "Onlu (10)", en: "Decimal (10)" }, 3],
  [16, { tr: "Onaltılı (16)", en: "Hexadecimal (16)" }, 2],
] as const;

export default function NumberBaseConverter() {
  const { locale } = useI18n();
  const tr = locale === "tr";
  const [value, setValue] = useState<{ text: string; base: number }>({ text: "2026", base: 10 });
  const [custom, setCustom] = useState(36);
  const n = parseBase(value.text, value.base);
  const shown = (base: number) => (value.base === base ? value.text : n === null ? "" : toBase(n, base));

  const field = (base: number, label: string, grp?: number) => (
    <div key={`${base}-${label}`} className="flex items-end gap-2">
      <label className="flex-1 text-sm font-medium">
        {label}
        <input
          value={shown(base)}
          spellCheck={false}
          aria-invalid={(value.base === base && n === null) || undefined}
          onChange={(e) => setValue({ text: e.currentTarget.value, base })}
          className="mt-1 w-full rounded-[10px] border-[1.5px] border-ink bg-paper px-3 py-2 font-mono text-base"
        />
        {grp && n !== null && value.base !== base && <span className="text-graphite mt-0.5 block font-mono text-xs break-all">{group(toBase(n, base), grp)}</span>}
      </label>
      <CopyButton compact text={shown(base)} />
    </div>
  );

  const bits = n === null ? 0 : (n < B(0) ? -n : n).toString(2).length;
  return (
    <div className="space-y-4">
      <Box>
        <div className="space-y-3">
          {MAIN.map(([b, l, g]) => field(b, l[locale], g))}
          <div className="grid grid-cols-[8rem_minmax(0,1fr)] items-end gap-3">
            <NumberField label={tr ? "Özel taban" : "Custom base"} value={custom} min={2} max={36} onChange={setCustom} />
            {field(custom, tr ? `Taban ${custom}` : `Base ${custom}`)}
          </div>
        </div>
      </Box>
      {n === null && value.text.trim() !== "" && <ErrorNote>{tr ? `Bu değer ${value.base} tabanında geçerli değil.` : `That isn't a valid base-${value.base} number.`}</ErrorNote>}
      {n !== null && (
        <p className="text-graphite text-sm">
          {tr ? `${bits} bit gerekir` : `Needs ${bits} bits`} · {n >= B(0) && n < B(2) ** B(53) ? (tr ? "JavaScript sayısına sığar" : "fits a JavaScript number") : (tr ? "büyük sayı (BigInt) olarak hesaplandı" : "computed as a BigInt")}
        </p>
      )}
    </div>
  );
}
