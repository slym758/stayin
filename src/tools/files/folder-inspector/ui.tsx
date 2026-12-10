"use client";

import { useState } from "react";
import { useI18n } from "@/i18n/client";
import { formatBytes } from "@/core/files";
import { Box, Stats } from "@/components/tool/Panels";

const copy = {
  tr: { pick: "Klasör seç", files: "Dosya", folders: "Klasör", total: "Toplam boyut", byExt: "Uzantıya göre", largest: "En büyük 20 dosya", newest: "En son değişenler", note: "Klasördeki dosyaların yalnızca adı, boyutu ve tarihi okunur; içerik açılmaz, hiçbir şey yüklenmez.", none: "(uzantısız)" },
  en: { pick: "Choose folder", files: "Files", folders: "Folders", total: "Total size", byExt: "By extension", largest: "20 largest files", newest: "Recently changed", note: "Only names, sizes and dates are read; contents are not opened and nothing is uploaded.", none: "(no extension)" },
};

export default function FolderInspector() {
  const { locale } = useI18n();
  const c = copy[locale];
  const [files, setFiles] = useState<File[]>([]);
  const path = (f: File) => (f as File & { webkitRelativePath?: string }).webkitRelativePath || f.name;
  const total = files.reduce((s, f) => s + f.size, 0);
  const folders = new Set(files.map((f) => path(f).split("/").slice(0, -1).join("/")).filter(Boolean));
  const ext = new Map<string, { n: number; size: number }>();
  for (const f of files) { const e = /\.([^./]+)$/.exec(f.name)?.[1]?.toLowerCase() ?? c.none; const x = ext.get(e) ?? { n: 0, size: 0 }; ext.set(e, { n: x.n + 1, size: x.size + f.size }); }
  const exts = [...ext].sort((a, b) => b[1].size - a[1].size);
  const date = (t: number) => new Date(t).toLocaleString(locale === "tr" ? "tr-TR" : "en-GB", { dateStyle: "medium", timeStyle: "short" });
  return (
    <div className="space-y-4">
      <label className="bg-orange inline-flex min-h-11 cursor-pointer items-center rounded-[10px] border-[1.5px] border-ink px-5 font-bold text-white">
        {c.pick}
        <input type="file" className="sr-only" multiple {...{ webkitdirectory: "" }} onChange={(e) => setFiles([...(e.currentTarget.files ?? [])])} />
      </label>
      <p className="text-graphite text-sm">{c.note}</p>
      {files.length > 0 && (
        <>
          <Stats items={[[c.files, files.length.toLocaleString()], [c.folders, folders.size], [c.total, formatBytes(total, locale)]]} />
          <Box title={c.byExt}>
            <ul className="space-y-1.5 text-sm">
              {exts.slice(0, 25).map(([e, v]) => (
                <li key={e} className="grid grid-cols-[6rem_1fr_7rem] items-center gap-3">
                  <span className="font-mono">{e}</span>
                  <span className="h-3 rounded-full bg-[#ff8a5b]" style={{ width: `${Math.max(2, (v.size / (exts[0][1].size || 1)) * 100)}%` }} />
                  <span className="text-right font-mono text-xs">{v.n} · {formatBytes(v.size, locale)}</span>
                </li>
              ))}
            </ul>
          </Box>
          <Box title={c.largest}>
            <ol className="space-y-1 font-mono text-xs">{[...files].sort((a, b) => b.size - a.size).slice(0, 20).map((f, i) => <li key={i} className="flex justify-between gap-3"><span className="break-all">{path(f)}</span><span className="shrink-0">{formatBytes(f.size, locale)}</span></li>)}</ol>
          </Box>
          <Box title={c.newest}>
            <ol className="space-y-1 font-mono text-xs">{[...files].sort((a, b) => b.lastModified - a.lastModified).slice(0, 10).map((f, i) => <li key={i} className="flex justify-between gap-3"><span className="break-all">{path(f)}</span><span className="shrink-0">{date(f.lastModified)}</span></li>)}</ol>
          </Box>
        </>
      )}
    </div>
  );
}
