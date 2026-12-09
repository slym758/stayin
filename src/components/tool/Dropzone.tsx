"use client";

import { useEffect, useId, useRef, useState } from "react";
import { useI18n } from "@/i18n/client";
import { acceptsFile, toAcceptAttribute } from "@/core/mime";
import { LogoMark } from "@/components/ui/Logo";

interface Props {
  accepts: string[];
  multiple?: boolean;
  onFiles: (files: File[]) => void;
  compact?: boolean;
}

/** Drop, choose or paste files. Rejects types the tool can't open. */
export function Dropzone({ accepts, multiple, onFiles, compact }: Props) {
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
      if ((e.target as HTMLElement)?.closest("input, textarea, [contenteditable]")) return;
      if (e.clipboardData?.files.length) takeRef.current(e.clipboardData.files);
    };
    window.addEventListener("paste", onPaste);
    return () => window.removeEventListener("paste", onPaste);
  }, []);

  return (
    <div>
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
        className={`grid cursor-pointer place-items-center rounded-[14px] border-2 border-dashed border-ink text-center transition-colors ${over ? "bg-orange/10" : "bg-paper hover:bg-hover"} ${compact ? "min-h-28 p-4" : "min-h-56 p-6"}`}
      >
        <div>
          {!compact && <span className="inline-block text-ink"><LogoMark size={44} /></span>}
          <p className="font-display mt-2 text-xl font-bold">{t.drop.title}</p>
          <p className="text-graphite mt-1 text-sm">
            {t.drop.or} <span className="text-ink font-semibold underline decoration-orange decoration-2 underline-offset-4">{t.drop.choose}</span> · Ctrl V {t.drop.paste}
          </p>
          <p className="text-graphite mt-3 text-xs">{t.drop.stays}</p>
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
      {error && <p role="alert" className="text-danger mt-2 text-sm">{error}</p>}
    </div>
  );
}
