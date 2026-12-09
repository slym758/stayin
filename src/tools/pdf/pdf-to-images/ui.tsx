"use client";

import { useState } from "react";
import { useI18n } from "@/i18n/client";
import { FileTool } from "@/components/tool/FileTool";
import { Choice, TextField } from "@/components/tool/controls";
import type { ToolUiProps } from "@/components/tool/types";

const copy = {
  tr: { format: "Biçim", dpi: "Çözünürlük", screen: "Ekran", share: "Paylaşım", print: "Baskı", pages: "Sayfalar", hint: "Boş: tüm sayfalar · Örnek: 1-3, 5" },
  en: { format: "Format", dpi: "Resolution", screen: "Screen", share: "Sharing", print: "Print", pages: "Pages", hint: "Empty: all pages · Example: 1-3, 5" },
};

export default function PdfToImages({ toolId }: ToolUiProps) {
  const c = copy[useI18n().locale];
  const [format, setFormat] = useState<"image/jpeg" | "image/png">("image/jpeg");
  const [dpi, setDpi] = useState(150);
  const [pages, setPages] = useState("");
  return (
    <FileTool
      toolId={toolId}
      options={{ format, dpi, pages }}
      controls={
        <>
          <Choice label={c.format} value={format} onChange={setFormat} options={[{ value: "image/jpeg", label: "JPG" }, { value: "image/png", label: "PNG" }]} />
          <Choice label={c.dpi} value={dpi} onChange={setDpi} options={[{ value: 72, label: `${c.screen} · 72` }, { value: 150, label: `${c.share} · 150` }, { value: 300, label: `${c.print} · 300` }]} />
          <TextField label={c.pages} hint={c.hint} placeholder="1-3, 5" mono value={pages} onChange={setPages} />
        </>
      }
    />
  );
}
