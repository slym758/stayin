"use client";

import { ArrowDown, ArrowUp, X } from "lucide-react";
import { useI18n } from "@/i18n/client";
import { formatBytes } from "@/core/files";
import { Dropzone } from "./Dropzone";

const copy = {
  tr: { files: "Dosyalar (sırayla)", up: "Yukarı taşı", down: "Aşağı taşı", remove: "Çıkar" },
  en: { files: "Files (in order)", up: "Move up", down: "Move down", remove: "Remove" },
};

/** Ordered input list: move files up/down, remove them or add more. */
export function FileList({ files, accepts, onChange }: { files: File[]; accepts: string[]; onChange: (files: File[]) => void }) {
  const { locale } = useI18n();
  const c = copy[locale];
  const move = (i: number, d: -1 | 1) => {
    const next = [...files];
    [next[i], next[i + d]] = [next[i + d], next[i]];
    onChange(next);
  };
  const btn = "hover:bg-hover grid size-7 place-items-center rounded-md disabled:opacity-30";
  return (
    <div>
      <p className="mb-1 text-sm font-medium">{c.files}</p>
      <ol className="mb-2 space-y-1">
        {files.map((f, i) => (
          <li key={`${f.name}-${f.size}-${f.lastModified}-${i}`} className="bg-paper flex items-center gap-1 rounded-[10px] border border-line py-1 pr-1 pl-2 text-sm">
            <span className="text-graphite w-5 font-mono text-xs">{i + 1}</span>
            <span className="min-w-0 flex-1 truncate" title={f.name}>{f.name}</span>
            <span className="text-graphite font-mono text-xs">{formatBytes(f.size, locale)}</span>
            <button type="button" className={btn} aria-label={c.up} disabled={i === 0} onClick={() => move(i, -1)}><ArrowUp size={14} /></button>
            <button type="button" className={btn} aria-label={c.down} disabled={i === files.length - 1} onClick={() => move(i, 1)}><ArrowDown size={14} /></button>
            <button type="button" className={btn} aria-label={c.remove} onClick={() => onChange(files.filter((_, n) => n !== i))}><X size={14} /></button>
          </li>
        ))}
      </ol>
      <Dropzone compact multiple accepts={accepts} onFiles={(more) => onChange([...files, ...more])} />
    </div>
  );
}
