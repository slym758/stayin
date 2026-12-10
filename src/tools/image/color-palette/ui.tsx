"use client";

import { useEffect, useState } from "react";
import { useI18n } from "@/i18n/client";
import { downloadFile, renameFor } from "@/core/files";
import { Choice, Slider } from "@/components/tool/controls";
import { Button } from "@/components/ui/Button";
import { CopyButton } from "@/components/ui/CopyButton";
import type { ToolUiProps } from "@/components/tool/types";
import { palette, rgbToHsl, type Swatch } from "../_lib/analyze";
import { loadPixels, Panel, ToolLayout, useBlobUrl, useImages } from "../_lib/ImageInput";

const copy = {
  tr: { count: "Renk sayısı", format: "Gösterim", working: "Renkler hesaplanıyor…", png: "Palet resmi (PNG)", css: "CSS değişkenleri", json: "JSON", copyAll: "Hepsini kopyala", share: "pay" },
  en: { count: "Colours", format: "Format", working: "Finding colours…", png: "Palette image (PNG)", css: "CSS variables", json: "JSON", copyAll: "Copy all", share: "share" },
};
type Fmt = "hex" | "rgb" | "hsl";

const fmt = (s: Swatch, f: Fmt) => {
  if (f === "hex") return s.hex.toUpperCase();
  if (f === "rgb") return `rgb(${s.rgb.join(", ")})`;
  const [h, sat, l] = rgbToHsl(s.rgb);
  return `hsl(${h} ${sat}% ${l}%)`;
};

/** Readable text colour on a swatch. */
const ink = (s: Swatch) => (0.299 * s.rgb[0] + 0.587 * s.rgb[1] + 0.114 * s.rgb[2] > 150 ? "#1A1915" : "#FFFFFF");

async function palettePng(list: Swatch[]): Promise<Blob> {
  const w = 240;
  const canvas = new OffscreenCanvas(w * list.length, 320);
  const g = canvas.getContext("2d")!;
  list.forEach((s, i) => {
    g.fillStyle = s.hex;
    g.fillRect(i * w, 0, w, 320);
    g.fillStyle = ink(s);
    g.font = "600 26px ui-monospace, Consolas, monospace";
    g.fillText(s.hex.toUpperCase(), i * w + 20, 290);
  });
  return canvas.convertToBlob({ type: "image/png" });
}

export default function ColorPalette({ toolId }: ToolUiProps) {
  const c = copy[useI18n().locale];
  const { files, setFiles, picker } = useImages(toolId);
  const file = files[0];
  const url = useBlobUrl(file);
  const [count, setCount] = useState(6);
  const [f, setF] = useState<Fmt>("hex");
  const [result, setResult] = useState<{ key: string; list: Swatch[] } | null>(null);
  const key = file ? `${file.name}${file.size}${file.lastModified}:${count}` : "";

  useEffect(() => {
    if (!file) return;
    let live = true;
    loadPixels(file, 200).then((img) => live && setResult({ key, list: palette(img, count) }));
    return () => {
      live = false;
    };
  }, [file, count, key]);

  if (!file) return picker;
  const list = result?.key === key ? result.list : null;
  const css = list ? `:root {\n${list.map((s, i) => `  --color-${i + 1}: ${s.hex};`).join("\n")}\n}` : "";

  return (
    <ToolLayout
      onReset={() => setFiles([])}
      aside={
        <>
          <Slider label={c.count} value={count} min={2} max={12} onChange={setCount} />
          <Choice<Fmt> label={c.format} value={f} onChange={setF} options={(["hex", "rgb", "hsl"] as const).map((v) => ({ value: v, label: v.toUpperCase() }))} />
          {list && (
            <div className="grid gap-2">
              <Button variant="primary" onClick={async () => downloadFile(await palettePng(list), renameFor(file.name, "image/png", "-palette"))}>{c.png}</Button>
              <Button onClick={() => downloadFile(new Blob([css], { type: "text/css" }), "palette.css")}>{c.css}</Button>
              <Button onClick={() => downloadFile(new Blob([JSON.stringify(list.map((s) => ({ hex: s.hex, rgb: s.rgb, share: +s.share.toFixed(4) })), null, 2)], { type: "application/json" }), "palette.json")}>{c.json}</Button>
            </div>
          )}
        </>
      }
    >
      {url && (
        // eslint-disable-next-line @next/next/no-img-element -- local blob preview
        <img src={url} alt="" className="mx-auto max-h-80 rounded-[10px] border-[1.5px] border-ink" />
      )}
      {!list ? (
        <p aria-live="polite">{c.working}</p>
      ) : (
        <Panel actions={<CopyButton text={list.map((s) => fmt(s, f)).join("\n")} />}>
          <div className="flex h-16 overflow-hidden rounded-[10px] border-[1.5px] border-ink" aria-hidden="true">
            {list.map((s) => <div key={s.hex} style={{ background: s.hex, flexGrow: s.share }} />)}
          </div>
          <ul className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
            {list.map((s) => (
              <li key={s.hex} className="overflow-hidden rounded-[10px] border-[1.5px] border-ink">
                <div className="flex h-20 items-end p-2 font-mono text-xs" style={{ background: s.hex, color: ink(s) }}>%{Math.round(s.share * 100)} {c.share}</div>
                <div className="bg-paper flex items-center justify-between gap-2 p-2">
                  <span className="truncate font-mono text-xs">{fmt(s, f)}</span>
                  <CopyButton compact text={fmt(s, f)} />
                </div>
              </li>
            ))}
          </ul>
        </Panel>
      )}
    </ToolLayout>
  );
}
