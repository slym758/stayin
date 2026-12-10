"use client";

import { useEffect, useState } from "react";
import { useI18n } from "@/i18n/client";
import { formatBytes } from "@/core/files";
import { Box, ErrorNote, ResultRows, Stats } from "@/components/tool/Panels";
import { Button } from "@/components/ui/Button";
import { usePdfInput } from "../_lib/PdfPicker";
import { inspectPdf, type PdfInfo } from "./info";

const copy = {
  tr: { pages: "Sayfa", size: "Dosya boyutu", version: "PDF sürümü", images: "Resim", sizes: "Sayfa boyutları", page: "sayfa", props: "Belge özellikleri", title: "Başlık", author: "Yazar", subject: "Konu", keywords: "Anahtar kelimeler", creator: "Oluşturan program", producer: "PDF üreticisi", created: "Oluşturma", modified: "Değiştirme", features: "İçerik", encrypted: "Parola / şifreleme", fields: "Form alanı", outline: "İçindekiler (yer imleri)", attachments: "Ekli dosya", rotated: "Döndürülmüş sayfa", yes: "Var", no: "Yok", fonts: "Yazı tipleri", noFonts: "Gömülü metin yazı tipi yok; belge taranmış olabilir.", invalid: "Bu dosya okunamadı; PDF değil ya da bozuk.", other: "Başka PDF" },
  en: { pages: "Pages", size: "File size", version: "PDF version", images: "Images", sizes: "Page sizes", page: "pages", props: "Document properties", title: "Title", author: "Author", subject: "Subject", keywords: "Keywords", creator: "Created with", producer: "PDF producer", created: "Created", modified: "Modified", features: "Contents", encrypted: "Password / encryption", fields: "Form fields", outline: "Outline (bookmarks)", attachments: "Attachments", rotated: "Rotated pages", yes: "Yes", no: "No", fonts: "Fonts", noFonts: "No text fonts; the document may be a scan.", invalid: "This file could not be read; it is not a PDF or it is damaged.", other: "Another PDF" },
};

export default function PdfInfoUi({ toolId }: { toolId: string }) {
  const { locale } = useI18n();
  const c = copy[locale];
  const { file, setFile, picker } = usePdfInput(toolId);
  const [state, setState] = useState<{ for: File; info?: PdfInfo; error?: boolean } | null>(null);
  useEffect(() => {
    if (!file) return;
    let live = true;
    file.arrayBuffer().then((b) => inspectPdf(new Uint8Array(b))).then(
      (info) => live && setState({ for: file, info }),
      () => live && setState({ for: file, error: true }),
    );
    return () => { live = false; };
  }, [file]);
  if (!file) return picker;
  const info = state?.for === file ? state.info : undefined;
  const yn = (v: boolean) => (v ? c.yes : c.no);
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="font-mono text-sm break-all">{file.name}</p>
        <Button onClick={() => setFile(null)}>{c.other}</Button>
      </div>
      {state?.for === file && state.error && <ErrorNote>{c.invalid}</ErrorNote>}
      {info && (
        <>
          <Stats items={[[c.pages, info.pages], [c.size, formatBytes(file.size, locale)], [c.version, info.version], [c.images, info.images]]} />
          <Box title={c.sizes}>
            <ResultRows mono={false} rows={info.sizes.map((s) => [s.label, `${s.count} ${c.page}`])} />
          </Box>
          <Box title={c.props}>
            <ResultRows mono={false} rows={[[c.title, info.meta.title], [c.author, info.meta.author], [c.subject, info.meta.subject], [c.keywords, info.meta.keywords], [c.creator, info.meta.creator], [c.producer, info.meta.producer], [c.created, info.meta.created], [c.modified, info.meta.modified]]} />
          </Box>
          <Box title={c.features}>
            <ResultRows mono={false} rows={[[c.encrypted, yn(info.encrypted)], [c.fields, String(info.formFields)], [c.outline, yn(info.outline)], [c.attachments, String(info.attachments)], [c.rotated, String(info.rotated)]]} />
          </Box>
          <Box title={`${c.fonts} (${info.fonts.length})`}>
            {info.fonts.length ? <ul className="font-mono text-sm leading-7">{info.fonts.map((f) => <li key={f}>{f}</li>)}</ul> : <p className="text-graphite text-sm">{c.noFonts}</p>}
          </Box>
        </>
      )}
    </div>
  );
}
