"use client";

import { useState } from "react";
import { zipSync, type Zippable } from "fflate";
import { useI18n } from "@/i18n/client";
import { downloadFile } from "@/core/files";
import { Dropzone } from "@/components/tool/Dropzone";
import { Choice, Slider, TextField, Toggle } from "@/components/tool/controls";
import { SplitLayout } from "@/components/tool/Panels";
import { Button } from "@/components/ui/Button";
import { renameOne, uniqueNames, type RenameRule } from "../_lib/fileops";

const copy = {
  tr: { pattern: "Ad kalıbı", hint: "{name} eski ad, {n} sıra no, {date} tarih, {ext} uzantı", find: "Bul", replace: "Yerine", start: "İlk numara", pad: "Basamak", case: "Harf", keep: "Aynı", lower: "küçük", upper: "BÜYÜK", slug: "Web'e uygun ad (Türkçe harf ve boşluk yok)", sort: "Sıra", byName: "Ada göre", byDate: "Tarihe göre", asGiven: "Eklendiği gibi", zip: "ZIP olarak indir", add: "Dosya ekle", clear: "Temizle", before: "Eski ad", after: "Yeni ad", note: "Tarayıcı dosyaları diskte yeniden adlandıramaz; yeni adlarla bir ZIP indirirsin." },
  en: { pattern: "Name pattern", hint: "{name} old name, {n} number, {date} date, {ext} extension", find: "Find", replace: "Replace with", start: "First number", pad: "Digits", case: "Case", keep: "Same", lower: "lower", upper: "UPPER", slug: "Web-safe names (no accents or spaces)", sort: "Order", byName: "By name", byDate: "By date", asGiven: "As added", zip: "Download as ZIP", add: "Add files", clear: "Clear", before: "Old name", after: "New name", note: "Browsers cannot rename files on disk; you download a ZIP with the new names." },
};

export default function BatchRename() {
  const c = copy[useI18n().locale];
  const [files, setFiles] = useState<File[]>([]);
  const [r, setR] = useState<RenameRule>({ pattern: "{name}", find: "", replace: "", start: 1, pad: 3, case: "keep", slug: false });
  const [sort, setSort] = useState<"asGiven" | "byName" | "byDate">("asGiven");
  const set = <K extends keyof RenameRule>(k: K) => (v: RenameRule[K]) => setR((p) => ({ ...p, [k]: v }));
  const ordered = sort === "byName" ? [...files].sort((a, b) => a.name.localeCompare(b.name, "tr", { numeric: true })) : sort === "byDate" ? [...files].sort((a, b) => a.lastModified - b.lastModified) : files;
  const names = uniqueNames(ordered.map((f, i) => renameOne(f.name, i, f.lastModified, r)));
  async function zip() {
    const entries: Zippable = {};
    for (const [i, f] of ordered.entries()) entries[names[i]] = [new Uint8Array(await f.arrayBuffer()), { level: 0 }];
    downloadFile(new Blob([zipSync(entries) as BlobPart], { type: "application/zip" }), "renamed.zip");
  }
  if (!files.length) return <Dropzone accepts={["*/*"]} multiple onFiles={setFiles} />;
  return (
    <SplitLayout
      aside={
        <>
          <TextField label={c.pattern} hint={c.hint} mono value={r.pattern} onChange={set("pattern")} />
          <div className="grid grid-cols-2 gap-2"><TextField label={c.find} value={r.find} onChange={set("find")} /><TextField label={c.replace} value={r.replace} onChange={set("replace")} /></div>
          <Slider label={c.start} value={r.start} min={0} max={100} onChange={set("start")} />
          <Slider label={c.pad} value={r.pad} min={1} max={6} onChange={set("pad")} />
          <Choice label={c.case} value={r.case} onChange={set("case")} options={(["keep", "lower", "upper"] as const).map((v) => ({ value: v, label: c[v] }))} />
          <Toggle label={c.slug} checked={r.slug} onChange={set("slug")} />
          <Choice label={c.sort} value={sort} onChange={setSort} options={(["asGiven", "byName", "byDate"] as const).map((v) => ({ value: v, label: c[v] }))} />
          <Button variant="primary" className="w-full" onClick={() => void zip()}>{c.zip}</Button>
          <Button className="w-full" onClick={() => setFiles([])}>{c.clear}</Button>
          <p className="text-graphite text-xs">{c.note}</p>
        </>
      }
    >
      <Dropzone compact accepts={["*/*"]} multiple onFiles={(f) => setFiles((p) => [...p, ...f])} />
      <table className="w-full text-left text-sm">
        <thead><tr className="border-b-[1.5px] border-ink"><th className="py-2 pr-2">{c.before}</th><th className="py-2">{c.after}</th></tr></thead>
        <tbody>{ordered.map((f, i) => <tr key={i} className="border-b border-ink/10"><td className="text-graphite py-1.5 pr-2 font-mono break-all">{f.name}</td><td className="py-1.5 font-mono break-all">{names[i]}</td></tr>)}</tbody>
      </table>
    </SplitLayout>
  );
}
