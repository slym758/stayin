"use client";

import { useEffect, useState } from "react";
import { useI18n } from "@/i18n/client";
import { formatBytes } from "@/core/files";
import { DiffTool } from "@/components/tool/DiffTool";
import { Dropzone } from "@/components/tool/Dropzone";
import { ErrorNote } from "@/components/tool/Panels";
import { Button } from "@/components/ui/Button";
import { extract } from "../_lib/text";

const copy = {
  tr: { a: "Eski / ilk PDF", b: "Yeni / ikinci PDF", reading: "Metinler okunuyor…", other: "Baştan başla", error: "PDF'lerden biri okunamadı ya da parolayla korunuyor.", empty: "PDF'lerden birinde seçilebilir metin yok (taranmış belge olabilir).", note: "Karşılaştırma iki PDF'in seçilebilir metni üzerinden yapılır; düzen ve görseller karşılaştırılmaz. Dosyalar yüklenmez." },
  en: { a: "Old / first PDF", b: "New / second PDF", reading: "Reading text…", other: "Start over", error: "One of the PDFs could not be read or is password-protected.", empty: "One of the PDFs has no selectable text (it may be a scan).", note: "The comparison uses the selectable text of both PDFs; layout and images are not compared. Files are not uploaded." },
};

export default function ComparePdf() {
  const { locale } = useI18n();
  const c = copy[locale];
  const [a, setA] = useState<File | null>(null);
  const [b, setB] = useState<File | null>(null);
  const [res, setRes] = useState<{ key: string; a?: string; b?: string; error?: string } | null>(null);
  const key = a && b ? `${a.name}${a.size}${a.lastModified}|${b.name}${b.size}${b.lastModified}` : "";
  useEffect(() => {
    if (!a || !b) return;
    let live = true;
    const k = `${a.name}${a.size}${a.lastModified}|${b.name}${b.size}${b.lastModified}`;
    const join = (pages: string[]) => pages.join("\n\n");
    Promise.all([extract(a, () => {}), extract(b, () => {})]).then(
      ([pa, pb]) => live && setRes(!join(pa).trim() || !join(pb).trim() ? { key: k, error: c.empty } : { key: k, a: join(pa), b: join(pb) }),
      () => live && setRes({ key: k, error: c.error }),
    );
    return () => { live = false; };
  }, [a, b, c]);
  const r = res?.key === key ? res : null;
  return (
    <div className="space-y-4">
      <div className="grid gap-4 md:grid-cols-2">
        {([[c.a, a, setA], [c.b, b, setB]] as const).map(([label, f, set]) => (
          <div key={label}>
            <p className="mb-1 text-sm font-medium">{label}</p>
            {f ? <p className="rounded-[10px] border-[1.5px] border-ink p-3 font-mono text-sm break-all">{f.name} · {formatBytes(f.size, locale)}</p> : <Dropzone compact accepts={["application/pdf"]} onFiles={(x) => set(x[0])} />}
          </div>
        ))}
      </div>
      {(a || b) && <Button onClick={() => { setA(null); setB(null); setRes(null); }}>{c.other}</Button>}
      {a && b && !r && <p className="text-graphite">{c.reading}</p>}
      {r?.error && <ErrorNote>{r.error}</ErrorNote>}
      {r?.a !== undefined && <DiffTool key={key} mono={false} defaultBy="word" sampleA={r.a} sampleB={r.b} />}
      <p className="text-graphite text-sm">{c.note}</p>
    </div>
  );
}
