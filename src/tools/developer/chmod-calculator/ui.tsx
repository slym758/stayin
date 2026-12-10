"use client";

import { useState } from "react";
import { useI18n } from "@/i18n/client";
import { Box, ResultRows, TextInput } from "@/components/tool/Panels";

const WHO = [{ tr: "Sahip", en: "Owner" }, { tr: "Grup", en: "Group" }, { tr: "Diğerleri", en: "Others" }];
const PERM = [{ tr: "Okuma (r)", en: "Read (r)", bit: 4 }, { tr: "Yazma (w)", en: "Write (w)", bit: 2 }, { tr: "Çalıştırma (x)", en: "Execute (x)", bit: 1 }];
const SPECIAL = [{ tr: "setuid", en: "setuid", bit: 4 }, { tr: "setgid", en: "setgid", bit: 2 }, { tr: "Yapışkan bit", en: "Sticky bit", bit: 1 }];
const PRESETS = ["644", "755", "600", "700", "775", "666", "777", "400", "1777"];

function symbolic(mode: number) {
  const sp = (mode >> 9) & 7;
  return [6, 3, 0].map((sh, i) => {
    const v = (mode >> sh) & 7;
    const x = v & 1, s = sp & [4, 2, 1][i];
    const xc = i < 2 ? (s ? (x ? "s" : "S") : x ? "x" : "-") : s ? (x ? "t" : "T") : x ? "x" : "-";
    return (v & 4 ? "r" : "-") + (v & 2 ? "w" : "-") + xc;
  }).join("");
}
function parseInput(s: string): number | null {
  const t = s.trim();
  if (/^[0-7]{3,4}$/.test(t)) return parseInt(t, 8);
  const sym = t.replace(/^[-dl]/, "");
  if (/^[r-][w-][xsS-][r-][w-][xsS-][r-][w-][xtT-]$/.test(sym)) {
    let m = 0;
    [...sym].forEach((c, i) => {
      const sh = 8 - i;
      if (c === "r" || c === "w" || c === "x" || c === "s" || c === "t") m |= 1 << sh;
      if (c === "s" || c === "S") m |= i === 2 ? 0o4000 : 0o2000;
      if (c === "t" || c === "T") m |= 0o1000;
    });
    return m;
  }
  return null;
}

export default function ChmodCalculator() {
  const { locale } = useI18n();
  const tr = locale === "tr";
  const [mode, setMode] = useState(0o755);
  const [text, setText] = useState("755");
  const set = (m: number) => { setMode(m); setText(((m >> 9) & 7 ? (m & 0o7777).toString(8).padStart(4, "0") : (m & 0o777).toString(8).padStart(3, "0"))); };
  const octal = (mode >> 9) & 7 ? (mode & 0o7777).toString(8).padStart(4, "0") : (mode & 0o777).toString(8).padStart(3, "0");

  return (
    <div className="space-y-4">
      <TextInput label={tr ? "Sayısal (755) ya da sembolik (rwxr-xr-x) izin" : "Numeric (755) or symbolic (rwxr-xr-x)"} value={text} invalid={parseInput(text) === null} onChange={(v) => { setText(v); const m = parseInput(v); if (m !== null) setMode(m); }} />
      <div className="flex flex-wrap gap-2">
        {PRESETS.map((p) => <button key={p} type="button" onClick={() => set(parseInt(p, 8))} className="rounded-full border-[1.5px] border-ink px-3 py-1 font-mono text-sm hover:bg-ink/5">{p}</button>)}
      </div>
      <Box>
        <table className="w-full text-center text-sm">
          <thead><tr><th />{WHO.map((w, i) => <th key={i} className="py-1">{w[locale]}</th>)}</tr></thead>
          <tbody>
            {PERM.map((p) => (
              <tr key={p.bit} className="border-t border-ink/15">
                <th className="py-2 text-start font-medium">{p[locale]}</th>
                {[6, 3, 0].map((sh) => {
                  const bit = p.bit << sh;
                  return <td key={sh}><input type="checkbox" className="size-5 accent-[#FF5B1F]" aria-label={`${WHO[[6, 3, 0].indexOf(sh)][locale]} ${p[locale]}`} checked={!!(mode & bit)} onChange={() => set(mode ^ bit)} /></td>;
                })}
              </tr>
            ))}
          </tbody>
        </table>
        <div className="mt-3 flex flex-wrap gap-4 text-sm">
          {SPECIAL.map((s) => (
            <label key={s.bit} className="flex items-center gap-2"><input type="checkbox" className="size-4 accent-[#FF5B1F]" checked={!!(mode & (s.bit << 9))} onChange={() => set(mode ^ (s.bit << 9))} />{s[locale]}</label>
          ))}
        </div>
      </Box>
      <Box>
        <ResultRows rows={[
          [tr ? "Sayısal" : "Numeric", octal],
          [tr ? "Sembolik" : "Symbolic", symbolic(mode)],
          [tr ? "Komut" : "Command", `chmod ${octal} ${tr ? "dosya" : "file"}`],
          [tr ? "Göreli komut" : "Relative command", `chmod u=${symbolic(mode).slice(0, 3).replace(/-/g, "")},g=${symbolic(mode).slice(3, 6).replace(/-/g, "")},o=${symbolic(mode).slice(6).replace(/-/g, "")} ${tr ? "dosya" : "file"}`],
        ]} />
      </Box>
    </div>
  );
}
