"use client";

import { useMemo, useState } from "react";
import { RefreshCw } from "lucide-react";
import { useI18n } from "@/i18n/client";
import { Choice, NumberField, Toggle } from "@/components/tool/controls";
import { Button } from "@/components/ui/Button";
import { CopyButton } from "@/components/ui/CopyButton";
import { lorem, type LoremUnit } from "./lorem";

const copy = {
  tr: { unit: "Birim", paragraphs: "Paragraf", sentences: "Cümle", words: "Kelime", count: "Adet", lang: "Dil", la: "Latince", tr: "Türkçe kelimeler", classic: "“Lorem ipsum…” ile başlat", html: "<p> etiketleriyle", again: "Yeniden üret" },
  en: { unit: "Unit", paragraphs: "Paragraphs", sentences: "Sentences", words: "Words", count: "Count", lang: "Language", la: "Latin", tr: "Turkish words", classic: "Start with “Lorem ipsum…”", html: "Wrap in <p> tags", again: "Generate again" },
};

export function LoremTool() {
  const c = copy[useI18n().locale];
  const [unit, setUnit] = useState<LoremUnit>("paragraphs");
  const [count, setCount] = useState(3);
  const [lang, setLang] = useState<"la" | "tr">("la");
  const [classic, setClassic] = useState(true);
  const [html, setHtml] = useState(false);
  const [seed, setSeed] = useState(7);
  const text = useMemo(() => {
    const t = lorem(unit, count, lang, classic, seed);
    return html ? t.split("\n\n").map((p) => `<p>${p}</p>`).join("\n") : t;
  }, [unit, count, lang, classic, html, seed]);
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-end gap-x-6 gap-y-3">
        <Choice label={c.unit} value={unit} onChange={setUnit} options={(["paragraphs", "sentences", "words"] as const).map((v) => ({ value: v, label: c[v] }))} />
        <NumberField label={c.count} value={count} min={1} max={500} onChange={setCount} />
        <Choice label={c.lang} value={lang} onChange={setLang} options={(["la", "tr"] as const).map((v) => ({ value: v, label: c[v] }))} />
        <Toggle label={c.classic} checked={classic} onChange={setClassic} />
        <Toggle label={c.html} checked={html} onChange={setHtml} />
      </div>
      <textarea readOnly value={text} aria-label="Lorem ipsum" className="h-80 w-full resize-y rounded-[12px] border-[1.5px] border-ink bg-chalk p-4 leading-relaxed" />
      <div className="flex flex-wrap gap-2">
        <CopyButton text={text} />
        <Button onClick={() => setSeed((s) => s + 1)}><RefreshCw size={16} aria-hidden="true" />{c.again}</Button>
      </div>
    </div>
  );
}
