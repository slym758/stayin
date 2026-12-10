"use client";

import { useEffect, useState } from "react";
import { useI18n } from "@/i18n/client";
import { formatBytes } from "@/core/files";
import { Dropzone } from "@/components/tool/Dropzone";
import { Box, ResultRows } from "@/components/tool/Panels";
import { Button } from "@/components/ui/Button";
import { digestHex } from "@/tools/security/hash-generator/hash";
import { compareBytes, hexDump } from "../_lib/fileops";

const copy = {
  tr: { a: "Birinci dosya", b: "İkinci dosya", same: "Dosyalar birebir aynı.", differ: "Dosyalar farklı.", size: "Boyut", first: "İlk fark", diff: "Farklı bayt", around: "İlk farkın çevresi", other: "Baştan başla" },
  en: { a: "First file", b: "Second file", same: "The files are identical.", differ: "The files differ.", size: "Size", first: "First difference", diff: "Differing bytes", around: "Around the first difference", other: "Start over" },
};

interface Result { hashA: string; hashB: string; first: number; diff: number; a: Uint8Array; b: Uint8Array }

export default function FileCompare() {
  const { locale } = useI18n();
  const c = copy[locale];
  const [a, setA] = useState<File | null>(null);
  const [b, setB] = useState<File | null>(null);
  const [res, setRes] = useState<{ key: string; r: Result } | null>(null);
  const key = a && b ? `${a.name}${a.size}${a.lastModified}|${b.name}${b.size}${b.lastModified}` : "";
  useEffect(() => {
    if (!a || !b) return;
    let live = true;
    void Promise.all([a.arrayBuffer(), b.arrayBuffer()]).then(async ([x, y]) => {
      const ua = new Uint8Array(x), ub = new Uint8Array(y);
      const [hashA, hashB] = await Promise.all([digestHex(x, "SHA-256"), digestHex(y, "SHA-256")]);
      if (live) setRes({ key: `${a.name}${a.size}${a.lastModified}|${b.name}${b.size}${b.lastModified}`, r: { hashA, hashB, ...compareBytes(ua, ub), a: ua, b: ub } });
    });
    return () => { live = false; };
  }, [a, b]);
  const r = res?.key === key ? res.r : null;
  const win = r && r.first >= 0 ? Math.max(0, r.first - (r.first % 16) - 32) : 0;
  return (
    <div className="space-y-4">
      <div className="grid gap-4 md:grid-cols-2">
        {([[c.a, a, setA], [c.b, b, setB]] as const).map(([label, f, set]) => (
          <div key={label}>
            <p className="mb-1 text-sm font-medium">{label}</p>
            {f ? <p className="rounded-[10px] border-[1.5px] border-ink p-3 font-mono text-sm break-all">{f.name} · {formatBytes(f.size, locale)}</p> : <Dropzone compact accepts={["*/*"]} onFiles={(x) => set(x[0])} />}
          </div>
        ))}
      </div>
      {(a || b) && <Button onClick={() => { setA(null); setB(null); }}>{c.other}</Button>}
      {r && (
        <>
          <p className={`rounded-[12px] border-[1.5px] border-ink p-4 font-display text-xl font-bold ${r.first < 0 ? "bg-[#aee0c8]" : "bg-[#f3b3c5]"} text-[#1a1915]`}>{r.first < 0 ? c.same : c.differ}</p>
          <Box>
            <ResultRows rows={[[`SHA-256 · ${c.a}`, r.hashA], [`SHA-256 · ${c.b}`, r.hashB], [c.size, `${r.a.length} / ${r.b.length}`], [c.first, r.first >= 0 ? `0x${r.first.toString(16)} (${r.first})` : null], [c.diff, r.first >= 0 ? String(r.diff) : null]]} />
          </Box>
          {r.first >= 0 && (
            <Box title={c.around}>
              <pre className="overflow-x-auto font-mono text-xs leading-5">{hexDump(r.a.subarray(win, win + 80), win)}</pre>
              <hr className="my-2 border-ink/20" />
              <pre className="overflow-x-auto font-mono text-xs leading-5">{hexDump(r.b.subarray(win, win + 80), win)}</pre>
            </Box>
          )}
        </>
      )}
    </div>
  );
}
