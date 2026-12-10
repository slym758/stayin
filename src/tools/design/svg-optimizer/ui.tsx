"use client";

import { useMemo, useState } from "react";
import { useI18n } from "@/i18n/client";
import { downloadFile, formatBytes, textFile } from "@/core/files";
import { Slider, Toggle } from "@/components/tool/controls";
import { Box, ErrorNote, SplitLayout, Stats, TextArea } from "@/components/tool/Panels";
import { Button } from "@/components/ui/Button";
import { CopyButton } from "@/components/ui/CopyButton";
import { optimizeSvg, SVG_DEFAULTS, type SvgOptions } from "./svgo";

const copy = {
  tr: { input: "SVG kodu", open: "SVG dosyası aç", precision: "Ondalık hassasiyet", meta: "Başlık, açıklama ve üst veriyi sil", comments: "Yorumları sil", editor: "Düzenleyici izlerini sil (Inkscape, Illustrator, Figma)", collapse: "Boşlukları daralt", dims: "Genişlik/yükseklik sil (yalnız viewBox kalsın)", before: "Önce", after: "Sonra", saved: "Kazanç", output: "Küçültülmüş SVG", download: ".svg indir", preview: "Önizleme", invalid: "Bu bir SVG değil; <svg> ile başlayan kodu yapıştır.", ph: "<svg …>…</svg>" },
  en: { input: "SVG code", open: "Open SVG file", precision: "Decimal precision", meta: "Remove title, description and metadata", comments: "Remove comments", editor: "Remove editor leftovers (Inkscape, Illustrator, Figma)", collapse: "Collapse whitespace", dims: "Remove width/height (keep viewBox only)", before: "Before", after: "After", saved: "Saved", output: "Optimised SVG", download: "Download .svg", preview: "Preview", invalid: "This is not SVG; paste code that starts with <svg>.", ph: "<svg …>…</svg>" },
};

export default function SvgOptimizer() {
  const { locale } = useI18n();
  const c = copy[locale];
  const [src, setSrc] = useState("");
  const [name, setName] = useState("image.svg");
  const [o, setO] = useState<SvgOptions>(SVG_DEFAULTS);
  const set = <K extends keyof SvgOptions>(k: K) => (v: SvgOptions[K]) => setO((p) => ({ ...p, [k]: v }));
  const result = useMemo(() => {
    if (!src.trim()) return null;
    try { return { out: optimizeSvg(src, o) }; } catch { return { error: true as const }; }
  }, [src, o]);
  const size = (s: string) => new Blob([s]).size;
  const out = result && "out" in result ? result.out : "";
  return (
    <SplitLayout
      aside={
        <>
          <label className="block">
            <span className="sr-only">{c.open}</span>
            <input type="file" accept=".svg,image/svg+xml" className="text-sm" onChange={async (e) => { const f = e.currentTarget.files?.[0]; if (f) { setName(f.name); setSrc(await f.text()); } }} />
          </label>
          <Slider label={c.precision} value={o.precision} min={0} max={5} onChange={set("precision")} />
          <Toggle label={c.meta} checked={o.removeMeta} onChange={set("removeMeta")} />
          <Toggle label={c.comments} checked={o.removeComments} onChange={set("removeComments")} />
          <Toggle label={c.editor} checked={o.removeEditor} onChange={set("removeEditor")} />
          <Toggle label={c.collapse} checked={o.collapse} onChange={set("collapse")} />
          <Toggle label={c.dims} checked={o.removeDims} onChange={set("removeDims")} />
        </>
      }
    >
      <TextArea label={c.input} value={src} onChange={setSrc} rows={8} />
      {result && "error" in result && <ErrorNote>{c.invalid}</ErrorNote>}
      {out && (
        <>
          <Stats items={[[c.before, formatBytes(size(src), locale)], [c.after, formatBytes(size(out), locale)], [c.saved, `${Math.max(0, Math.round((1 - size(out) / size(src)) * 100))}%`]]} />
          <Box title={c.preview}>
            {/* eslint-disable-next-line @next/next/no-img-element -- local data URL preview */}
            <img alt="" className="mx-auto max-h-64 max-w-full" src={`data:image/svg+xml;charset=utf-8,${encodeURIComponent(out)}`} />
          </Box>
          <Box title={c.output}>
            <div className="mb-3 flex flex-wrap gap-2">
              <CopyButton text={out} />
              <Button onClick={() => downloadFile(textFile(out, name, "image/svg+xml"), name.replace(/\.svg$/i, "") + ".min.svg")}>{c.download}</Button>
            </div>
            <pre className="max-h-72 overflow-auto font-mono text-xs break-all whitespace-pre-wrap">{out}</pre>
          </Box>
        </>
      )}
    </SplitLayout>
  );
}
