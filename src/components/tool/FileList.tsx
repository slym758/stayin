"use client";

import { useEffect, useState } from "react";
import { ArrowDown, ArrowUp, X } from "lucide-react";
import { useI18n } from "@/i18n/client";
import { formatBytes } from "@/core/files";
import { Dropzone } from "./Dropzone";

const copy = {
  tr: {
    files: "Dosyalar (sırayla)",
    up: "Yukarı taşı",
    down: "Aşağı taşı",
    remove: "Çıkar",
    removed: "{name} çıkarıldı",
    undo: "Geri al",
  },
  en: {
    files: "Files (in order)",
    up: "Move up",
    down: "Move down",
    remove: "Remove",
    removed: "{name} removed",
    undo: "Undo",
  },
};

/** Ordered input list: move files up/down, remove them (with undo) or add more. */
export function FileList({
  files,
  accepts,
  onChange,
}: {
  files: File[];
  accepts: string[];
  onChange: (files: File[]) => void;
}) {
  const { locale } = useI18n();
  const c = copy[locale];
  const move = (i: number, d: -1 | 1) => {
    const next = [...files];
    [next[i], next[i + d]] = [next[i + d], next[i]];
    onChange(next);
  };
  // Removing is instant and reversible for a few seconds, instead of asking first.
  const [undo, setUndo] = useState<{ file: File; at: number } | null>(null);
  useEffect(() => {
    if (!undo) return;
    const timer = setTimeout(() => setUndo(null), 6000);
    return () => clearTimeout(timer);
  }, [undo]);
  const remove = (i: number) => {
    setUndo({ file: files[i], at: i });
    onChange(files.filter((_, n) => n !== i));
  };
  const btn =
    "hover:bg-hover grid size-9 place-items-center rounded-full disabled:opacity-30 sm:size-8";
  return (
    <div>
      <p className="mb-1 text-sm font-medium">{c.files}</p>
      <ol className="mb-2 space-y-1">
        {files.map((f, i) => (
          <li
            key={`${f.name}-${f.size}-${f.lastModified}-${i}`}
            className="bg-paper flex items-center gap-1 rounded-[14px] border border-line py-1 pr-1 pl-2.5 text-sm"
          >
            <span className="text-graphite w-5 font-mono text-xs">{i + 1}</span>
            <span className="min-w-0 flex-1 truncate" title={f.name}>
              {f.name}
            </span>
            <span className="text-graphite font-mono text-xs">
              {formatBytes(f.size, locale)}
            </span>
            <button
              type="button"
              className={btn}
              aria-label={c.up}
              disabled={i === 0}
              onClick={() => move(i, -1)}
            >
              <ArrowUp size={14} />
            </button>
            <button
              type="button"
              className={btn}
              aria-label={c.down}
              disabled={i === files.length - 1}
              onClick={() => move(i, 1)}
            >
              <ArrowDown size={14} />
            </button>
            <button
              type="button"
              className={btn}
              aria-label={c.remove}
              onClick={() => remove(i)}
            >
              <X size={14} />
            </button>
          </li>
        ))}
      </ol>
      <p
        aria-live="polite"
        className="empty:hidden mb-2 flex items-center justify-between gap-2 rounded-full bg-ink py-1 pr-1 pl-3 text-sm text-paper"
      >
        {undo && (
          <>
            <span className="min-w-0 truncate">
              {c.removed.replace("{name}", undo.file.name)}
            </span>
            <button
              type="button"
              className="shrink-0 rounded-full bg-[color-mix(in_oklab,var(--paper-solid)_18%,transparent)] px-3 py-1.5 font-semibold underline underline-offset-2"
              onClick={() => {
                const next = [...files];
                next.splice(Math.min(undo.at, next.length), 0, undo.file);
                onChange(next);
                setUndo(null);
              }}
            >
              {c.undo}
            </button>
          </>
        )}
      </p>
      <Dropzone
        compact
        multiple
        accepts={accepts}
        onFiles={(more) => onChange([...files, ...more])}
      />
    </div>
  );
}
