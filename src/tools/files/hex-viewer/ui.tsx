"use client";

import { useEffect, useMemo, useState } from "react";
import { useI18n } from "@/i18n/client";
import { formatBytes } from "@/core/files";
import { Dropzone } from "@/components/tool/Dropzone";
import { TextField } from "@/components/tool/controls";
import { SplitLayout } from "@/components/tool/Panels";
import { Button } from "@/components/ui/Button";
import { findBytes, hexDump, parseNeedle } from "../_lib/fileops";

const PAGE = 4096;
const copy = {
  tr: { find: "Ara", hint: "Metin ya da boşluklu hex (50 4b 03 04)", found: "{n} sonuç", none: "Bulunamadı", prev: "Önceki", next: "Sonraki", other: "Başka dosya", offset: "Konum", size: "Boyut" },
  en: { find: "Search", hint: "Text or spaced hex (50 4b 03 04)", found: "{n} matches", none: "Not found", prev: "Previous", next: "Next", other: "Another file", offset: "Offset", size: "Size" },
};

export default function HexViewer() {
  const { locale } = useI18n();
  const c = copy[locale];
  const [file, setFile] = useState<File | null>(null);
  const [bytes, setBytes] = useState<Uint8Array | null>(null);
  const [page, setPage] = useState(0);
  const [q, setQ] = useState("");
  useEffect(() => {
    if (!file) return;
    let live = true;
    // Cap at 64 MB so huge files do not exhaust memory.
    void file.slice(0, 64 * 1024 * 1024).arrayBuffer().then((b) => live && setBytes(new Uint8Array(b)));
    return () => { live = false; };
  }, [file]);
  const hits = useMemo(() => (bytes && q ? findBytes(bytes, parseNeedle(q)) : []), [bytes, q]);
  if (!file) return <Dropzone accepts={["*/*"]} onFiles={(f) => { setBytes(null); setPage(0); setFile(f[0]); }} />;
  const pages = bytes ? Math.max(1, Math.ceil(bytes.length / PAGE)) : 1;
  return (
    <SplitLayout
      aside={
        <>
          <p className="font-mono text-sm break-all">{file.name}</p>
          <p className="text-graphite text-sm">{c.size}: {formatBytes(file.size, locale)}</p>
          <TextField label={c.find} hint={c.hint} mono value={q} onChange={setQ} />
          {q && <p className="text-sm">{hits.length ? c.found.replace("{n}", String(hits.length)) : c.none}</p>}
          <ul className="max-h-48 space-y-1 overflow-auto font-mono text-xs">
            {hits.slice(0, 100).map((h) => <li key={h}><button type="button" className="underline" onClick={() => setPage(Math.floor(h / PAGE))}>0x{h.toString(16).padStart(8, "0")}</button></li>)}
          </ul>
          <Button className="w-full" onClick={() => setFile(null)}>{c.other}</Button>
        </>
      }
    >
      <div className="flex items-center justify-between gap-2">
        <Button disabled={page === 0} onClick={() => setPage(page - 1)}>{c.prev}</Button>
        <span className="font-mono text-sm">{c.offset} 0x{(page * PAGE).toString(16)} · {page + 1}/{pages}</span>
        <Button disabled={page >= pages - 1} onClick={() => setPage(page + 1)}>{c.next}</Button>
      </div>
      <pre className="overflow-x-auto rounded-[12px] border-[1.5px] border-ink bg-chalk p-3 font-mono text-xs leading-5">{bytes ? hexDump(bytes.subarray(page * PAGE, (page + 1) * PAGE), page * PAGE) : "…"}</pre>
    </SplitLayout>
  );
}
