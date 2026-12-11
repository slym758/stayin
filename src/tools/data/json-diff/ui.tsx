"use client";

import { useDeferredValue, useMemo, useState } from "react";
import { useI18n } from "@/i18n/client";
import { Box, ErrorNote, Stats, TextArea } from "@/components/tool/Panels";
import { Toggle } from "@/components/tool/controls";
import { CopyButton } from "@/components/ui/CopyButton";
import { jsonDiff, type Change } from "./diff";

const A = `{\n  "ad": "Stayin",\n  "surum": "1.4.0",\n  "ozellikler": ["pdf", "resim"],\n  "ayarlar": { "tema": "acik", "dil": "tr" }\n}`;
const Bs = `{\n  "ad": "Stayin",\n  "surum": "1.5.0",\n  "ozellikler": ["pdf", "resim", "veri"],\n  "ayarlar": { "tema": "koyu" },\n  "lisans": "MIT"\n}`;

const parse = (s: string): { ok: true; v: unknown } | { ok: false; e: string } => {
  try { return { ok: true, v: JSON.parse(s) }; } catch (e) { return { ok: false, e: e instanceof Error ? e.message : String(e) }; }
};
const show = (v: unknown) => (v === undefined ? "" : JSON.stringify(v));
const STYLE: Record<Change["kind"], string> = { added: "bg-[#2e9e5b26] border-[#2e9e5b]", removed: "bg-[#d4483b26] border-[#d4483b]", changed: "bg-[#e0a82e26] border-[#c48a12]" };

export default function JsonDiff() {
  const { locale } = useI18n();
  const tr = locale === "tr";
  const [a, setA] = useState(A);
  const [b, setB] = useState(Bs);
  const [arrayOrder, setArrayOrder] = useState(true);
  const da = useDeferredValue(a), db = useDeferredValue(b);
  const pa = useMemo(() => parse(da), [da]), pb = useMemo(() => parse(db), [db]);
  const changes = useMemo(() => (pa.ok && pb.ok ? jsonDiff(pa.v, pb.v, !arrayOrder) : []), [pa, pb, arrayOrder]);
  const count = (k: Change["kind"]) => changes.filter((c) => c.kind === k).length;
  const label = { added: tr ? "Eklendi" : "Added", removed: tr ? "Silindi" : "Removed", changed: tr ? "Değişti" : "Changed" };
  const report = changes.map((c) => `${c.kind === "added" ? "+" : c.kind === "removed" ? "-" : "~"} ${c.path}: ${c.kind === "changed" ? `${show(c.from)} → ${show(c.to)}` : show(c.kind === "added" ? c.to : c.from)}`).join("\n");

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <TextArea label={tr ? "Eski JSON" : "Original JSON"} value={a} onChange={setA} rows={12} />
        <TextArea label={tr ? "Yeni JSON" : "Changed JSON"} value={b} onChange={setB} rows={12} />
      </div>
      {!pa.ok && <ErrorNote>{tr ? "Eski JSON: " : "Original: "}{pa.e}</ErrorNote>}
      {!pb.ok && <ErrorNote>{tr ? "Yeni JSON: " : "Changed: "}{pb.e}</ErrorNote>}
      <Toggle label={tr ? "Dizilerde sıra önemli" : "Array order matters"} checked={arrayOrder} onChange={setArrayOrder} />
      {pa.ok && pb.ok && (
        <>
          <Stats items={[[label.added, count("added")], [label.removed, count("removed")], [label.changed, count("changed")]]} />
          <Box title={changes.length ? (tr ? "Farklar" : "Differences") : (tr ? "İki JSON aynı" : "The two JSON documents are identical")}>
            {changes.length > 0 && (
              <>
                <div className="mb-2 flex justify-end"><CopyButton text={report} /></div>
                <ul className="space-y-1.5 font-mono text-sm">
                  {changes.slice(0, 2000).map((c, i) => (
                    <li key={i} className={`rounded-[10px] border-s-4 px-3 py-1.5 ${STYLE[c.kind]}`}>
                      <span className="font-sans text-xs font-semibold uppercase">{label[c.kind]}</span> <span className="font-semibold">{c.path}</span>
                      <div className="break-all">{c.kind === "changed" ? <><span className="line-through opacity-70">{show(c.from)}</span> → {show(c.to)}</> : show(c.kind === "added" ? c.to : c.from)}</div>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </Box>
        </>
      )}
    </div>
  );
}
