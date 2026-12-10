"use client";

import { useEffect, useState } from "react";
import { useI18n } from "@/i18n/client";
import { formatBytes } from "@/core/files";
import { Choice } from "@/components/tool/controls";
import { CopyButton } from "@/components/ui/CopyButton";
import type { ToolUiProps } from "@/components/tool/types";
import { Panel, ToolLayout, useImages } from "../_lib/ImageInput";

const copy = {
  tr: { format: "Biçim", uri: "Data URI", raw: "Yalnız Base64", html: "HTML <img>", css: "CSS arka plan", md: "Markdown", size: "Kod uzunluğu", warn: "Base64, dosyadan yaklaşık %33 daha büyüktür. 10 KB'tan büyük resimleri gömmek sayfayı yavaşlatabilir; küçük ikonlar için idealdir.", working: "Kodlanıyor…" },
  en: { format: "Format", uri: "Data URI", raw: "Base64 only", html: "HTML <img>", css: "CSS background", md: "Markdown", size: "Code length", warn: "Base64 is about 33% larger than the file. Embedding images over 10 KB can slow a page down; ideal for small icons.", working: "Encoding…" },
};
type Fmt = "uri" | "raw" | "html" | "css" | "md";

const read = (f: Blob) =>
  new Promise<string>((res, rej) => {
    const r = new FileReader();
    r.onload = () => res(String(r.result));
    r.onerror = () => rej(r.error);
    r.readAsDataURL(f);
  });

export default function ImageToBase64({ toolId }: ToolUiProps) {
  const { locale } = useI18n();
  const c = copy[locale];
  const { files, setFiles, picker } = useImages(toolId, false, ["image/jpeg", "image/png", "image/webp", "image/gif", "image/svg+xml", "image/avif", "image/x-icon", "image/bmp"]);
  const file = files[0];
  const [fmt, setFmt] = useState<Fmt>("uri");
  const [data, setData] = useState<{ file: File; uri: string } | null>(null);
  useEffect(() => {
    if (!file) return;
    let live = true;
    read(file).then((uri) => live && setData({ file, uri }));
    return () => {
      live = false;
    };
  }, [file]);

  if (!file) return picker;
  const uri = data?.file === file ? data.uri : "";
  const name = file.name.replace(/"/g, "");
  const out = !uri ? "" : fmt === "uri" ? uri : fmt === "raw" ? uri.slice(uri.indexOf(",") + 1) : fmt === "html" ? `<img src="${uri}" alt="${name}">` : fmt === "css" ? `background-image: url("${uri}");` : `![${name}](${uri})`;

  return (
    <ToolLayout
      onReset={() => setFiles([])}
      aside={
        <>
          <Choice<Fmt> label={c.format} value={fmt} onChange={setFmt} options={(["uri", "raw", "html", "css", "md"] as const).map((v) => ({ value: v, label: c[v] }))} />
          <p className="text-sm">{c.size}: <span className="font-mono">{out.length.toLocaleString(locale)}</span> ({formatBytes(out.length, locale)})</p>
          <p className="text-graphite text-xs">{c.warn}</p>
        </>
      }
    >
      <Panel actions={<CopyButton text={out} />}>
        {uri && (
          // eslint-disable-next-line @next/next/no-img-element -- local data preview
          <img src={uri} alt="" className="mb-3 max-h-40 rounded-[8px] border-[1.5px] border-ink" />
        )}
        <textarea readOnly value={out || c.working} spellCheck={false} className="bg-paper h-64 w-full resize-y rounded-[10px] border-[1.5px] border-ink p-3 font-mono text-xs break-all" />
      </Panel>
    </ToolLayout>
  );
}
