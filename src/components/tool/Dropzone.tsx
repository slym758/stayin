"use client";

import { useEffect, useId, useRef, useState } from "react";
import { useI18n } from "@/i18n/client";
import { acceptsFile, toAcceptAttribute } from "@/core/mime";
import { Upload } from "lucide-react";

interface Props {
  accepts: string[];
  multiple?: boolean;
  onFiles: (files: File[]) => void;
  compact?: boolean;
  /** Stretch to the height of the parent (home hero). */
  fill?: boolean;
  /** Extra line under the privacy note, e.g. which file types are welcome. */
  hint?: string;
}

/** Drop, choose or paste files. Rejects types the tool can't open. */
export function Dropzone({
  accepts,
  multiple,
  onFiles,
  compact,
  fill,
  hint,
}: Props) {
  const { t } = useI18n();
  const inputId = useId();
  const [over, setOver] = useState(false);
  const [error, setError] = useState("");
  const onFilesRef = useRef(onFiles);
  useEffect(() => {
    onFilesRef.current = onFiles;
  });

  function take(list: FileList | File[] | null | undefined) {
    const files = Array.from(list ?? []);
    if (!files.length) return;
    const ok = files.filter((f) => acceptsFile(accepts, f));
    setError(ok.length < files.length ? t.drop.wrongType : "");
    if (ok.length) onFilesRef.current(multiple ? ok : ok.slice(0, 1));
  }
  const takeRef = useRef(take);
  useEffect(() => {
    takeRef.current = take;
  });

  useEffect(() => {
    const onPaste = (e: ClipboardEvent) => {
      if (
        (e.target as HTMLElement)?.closest("input, textarea, [contenteditable]")
      )
        return;
      if (e.clipboardData?.files.length) takeRef.current(e.clipboardData.files);
    };
    window.addEventListener("paste", onPaste);
    return () => window.removeEventListener("paste", onPaste);
  }, []);

  return (
    <div className={fill ? "h-full" : undefined}>
      <label
        htmlFor={inputId}
        onDragOver={(e) => {
          e.preventDefault();
          setOver(true);
        }}
        onDragLeave={() => setOver(false)}
        onDrop={(e) => {
          e.preventDefault();
          setOver(false);
          take(e.dataTransfer.files);
        }}
        className={`group grid cursor-pointer place-items-center rounded-[24px] border-2 border-dashed border-ink text-center transition-[background-color,transform] duration-200 ${over ? "wash-strong scale-[1.01]" : "bg-paper hover:bg-chalk"} ${compact ? "min-h-24 p-4" : "min-h-60 p-6"} ${fill ? "h-full" : ""}`}
      >
        <div>
          {!compact && (
            <span className="bg-ink text-paper inline-grid size-14 place-items-center rounded-full shadow-[0_10px_30px_-10px_rgba(0,0,0,.5)] transition-transform duration-200 group-hover:-translate-y-0.5">
              <Upload size={24} aria-hidden="true" />
            </span>
          )}
          <p
            className={`font-display font-bold ${compact ? "text-base" : "mt-3 text-xl"}`}
          >
            {t.drop.title}
          </p>
          <p className="text-graphite mt-1 text-sm">
            {t.drop.or}{" "}
            <span className="text-ink font-semibold underline decoration-2 underline-offset-4">
              {t.drop.choose}
            </span>
            , Ctrl V {t.drop.paste}
          </p>
          <p className="text-graphite mt-3 text-xs">{t.drop.stays}</p>
          {hint && <p className="text-graphite mt-1 text-xs">{hint}</p>}
        </div>
        <input
          id={inputId}
          type="file"
          className="sr-only"
          accept={toAcceptAttribute(accepts)}
          multiple={multiple}
          onChange={(e) => {
            take(e.currentTarget.files);
            e.currentTarget.value = "";
          }}
        />
      </label>
      {error && (
        <p role="alert" className="text-danger mt-2 text-sm">
          {error}
        </p>
      )}
    </div>
  );
}
