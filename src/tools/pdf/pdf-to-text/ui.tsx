"use client";

import { useEffect, useState } from "react";
import { useI18n } from "@/i18n/client";
import { downloadFile, renameFor, textFile } from "@/core/files";
import { ErrorNote, Output, SplitLayout, Stats } from "@/components/tool/Panels";
import { Toggle } from "@/components/tool/controls";
import { Button } from "@/components/ui/Button";
import { usePdfInput } from "../_lib/PdfPicker";
import { openPdf } from "../_lib/render";

const copy = {
  tr: { text: "Metin", pages: "Sayfa", words: "Kelime", chars: "Karakter", marks: "Sayfa ayraçları ekle", download: ".txt indir", other: "Başka PDF", reading: "Okunuyor… {p}", empty: "Bu PDF'te seçilebilir metin yok; büyük ihtimalle taranmış bir belge. Metni almak için önce OCR gerekir.", error: "Bu PDF okunamadı ya da parolayla korunuyor.", page: "Sayfa" },
  en: { text: "Text", pages: "Pages", words: "Words", chars: "Characters", marks: "Add page markers", download: "Download .txt", other: "Another PDF", reading: "Reading… {p}", empty: "This PDF has no selectable text; it is probably a scan. It needs OCR first.", error: "This PDF could not be read or is password-protected.", page: "Page" },
};

async function extract(file: File, onPage: (p: number, n: number) => void): Promise<string[]> {
  const doc = await openPdf(file);
  const pages: string[] = [];
  for (let i = 1; i <= doc.numPages; i++) {
    const page = await doc.getPage(i);
    const content = await page.getTextContent();
    let s = "";
    for (const item of content.items) {
      if (!("str" in item)) continue;
      s += item.str + (item.hasEOL ? "\n" : "");
    }
    pages.push(s.replace(/[ \t]+\n/g, "\n").replace(/\n{3,}/g, "\n\n").trim());
    page.cleanup();
    onPage(i, doc.numPages);
  }
  void doc.cleanup();
  return pages;
}

export default function PdfToText({ toolId }: { toolId: string }) {
  const c = copy[useI18n().locale];
  const { file, setFile, picker } = usePdfInput(toolId);
  const [state, setState] = useState<{ for: File; pages?: string[]; progress?: string; error?: boolean } | null>(null);
  const [marks, setMarks] = useState(true);
  useEffect(() => {
    if (!file) return;
    let live = true;
    extract(file, (p, n) => live && setState({ for: file, progress: `${p}/${n}` })).then(
      (pages) => live && setState({ for: file, pages }),
      () => live && setState({ for: file, error: true }),
    );
    return () => { live = false; };
  }, [file]);
  if (!file) return picker;
  const cur = state?.for === file ? state : null;
  const pages = cur?.pages;
  const text = pages ? (marks ? pages.map((p, i) => `--- ${c.page} ${i + 1} ---\n${p}`).join("\n\n") : pages.join("\n\n")) : "";
  const body = pages?.join(" ") ?? "";
  return (
    <SplitLayout
      aside={
        <>
          <p className="font-mono text-sm break-all">{file.name}</p>
          <Toggle label={c.marks} checked={marks} onChange={setMarks} />
          <Button variant="primary" className="w-full" disabled={!text} onClick={() => downloadFile(textFile(text, renameFor(file.name, "text/plain")), renameFor(file.name, "text/plain"))}>{c.download}</Button>
          <Button className="w-full" onClick={() => setFile(null)}>{c.other}</Button>
        </>
      }
    >
      {cur?.error && <ErrorNote>{c.error}</ErrorNote>}
      {cur?.progress && <p className="text-graphite text-sm">{c.reading.replace("{p}", cur.progress)}</p>}
      {pages && (
        <>
          <Stats items={[[c.pages, pages.length], [c.words, body.split(/\s+/).filter(Boolean).length.toLocaleString()], [c.chars, body.length.toLocaleString()]]} />
          {body.trim() ? <Output label={c.text} value={text} rows={18} /> : <ErrorNote>{c.empty}</ErrorNote>}
        </>
      )}
    </SplitLayout>
  );
}
