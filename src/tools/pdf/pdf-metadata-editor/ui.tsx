"use client";

import { useEffect, useState } from "react";
import { PDFDocument } from "pdf-lib";
import { useI18n } from "@/i18n/client";
import { downloadFile, renameFor } from "@/core/files";
import { ErrorNote, SplitLayout, TextInput } from "@/components/tool/Panels";
import { Button } from "@/components/ui/Button";
import { readMeta, stripMeta, type Meta } from "../_lib/ops";
import { usePdfInput } from "../_lib/PdfPicker";
import { pdfFile } from "../_lib/pdf";

const copy = {
  tr: { title: "Başlık", author: "Yazar", subject: "Konu", keywords: "Anahtar kelimeler (virgülle)", creator: "Oluşturan program", producer: "PDF üreticisi", save: "Kaydet ve indir", clear: "Hepsini temizle", other: "Başka PDF", invalid: "Bu PDF okunamadı ya da parolayla korunuyor.", note: "Tarihler kaydederken güncellenir. Sayfa içeriği değişmez." },
  en: { title: "Title", author: "Author", subject: "Subject", keywords: "Keywords (comma separated)", creator: "Created with", producer: "PDF producer", save: "Save and download", clear: "Clear all", other: "Another PDF", invalid: "This PDF could not be read or is password-protected.", note: "Dates are updated on save. Page content is unchanged." },
};

type Fields = Pick<Meta, "title" | "author" | "subject" | "keywords" | "creator" | "producer">;
const KEYS: (keyof Fields)[] = ["title", "author", "subject", "keywords", "creator", "producer"];

export default function MetadataEditor({ toolId }: { toolId: string }) {
  const c = copy[useI18n().locale];
  const { file, setFile, picker } = usePdfInput(toolId);
  const [loaded, setLoaded] = useState<{ for: File; doc?: PDFDocument; error?: boolean } | null>(null);
  const [fields, setFields] = useState<Fields | null>(null);
  useEffect(() => {
    if (!file) return;
    let live = true;
    file.arrayBuffer().then((b) => PDFDocument.load(b, { updateMetadata: false })).then(
      (doc) => { if (!live) return; setLoaded({ for: file, doc }); setFields(readMeta(doc)); },
      () => live && setLoaded({ for: file, error: true }),
    );
    return () => { live = false; };
  }, [file]);
  if (!file) return picker;
  const doc = loaded?.for === file ? loaded.doc : undefined;

  async function save() {
    if (!doc || !fields || !file) return;
    stripMeta(doc);
    if (fields.title) doc.setTitle(fields.title);
    if (fields.author) doc.setAuthor(fields.author);
    if (fields.subject) doc.setSubject(fields.subject);
    const kw = fields.keywords.split(/[,;]/).map((k) => k.trim()).filter(Boolean);
    if (kw.length) doc.setKeywords(kw);
    if (fields.creator) doc.setCreator(fields.creator);
    if (fields.producer) doc.setProducer(fields.producer);
    const now = new Date();
    doc.setCreationDate(now);
    doc.setModificationDate(now);
    const out = await pdfFile(doc, renameFor(file.name, "application/pdf", "-edited"), { updateMetadata: false });
    downloadFile(out, out.name);
  }

  return (
    <SplitLayout
      aside={
        <>
          <p className="font-mono text-sm break-all">{file.name}</p>
          <Button variant="primary" className="w-full" disabled={!doc} onClick={() => void save()}>{c.save}</Button>
          <Button className="w-full" disabled={!fields} onClick={() => setFields({ title: "", author: "", subject: "", keywords: "", creator: "", producer: "" })}>{c.clear}</Button>
          <Button className="w-full" onClick={() => { setFile(null); setFields(null); }}>{c.other}</Button>
          <p className="text-graphite text-sm">{c.note}</p>
        </>
      }
    >
      {loaded?.for === file && loaded.error && <ErrorNote>{c.invalid}</ErrorNote>}
      {doc && fields && KEYS.map((k) => <TextInput key={k} label={c[k]} mono={false} value={fields[k]} onChange={(v) => setFields({ ...fields, [k]: v })} />)}
    </SplitLayout>
  );
}
