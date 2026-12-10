"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { useI18n } from "@/i18n/client";
import { downloadFile } from "@/core/files";
import { Choice, NumberField } from "@/components/tool/controls";
import { Button } from "@/components/ui/Button";

export type Draw = (g: CanvasRenderingContext2D | OffscreenCanvasRenderingContext2D, w: number, h: number) => void;
type Fmt = "image/png" | "image/jpeg" | "image/webp";

const copy = {
  tr: { size: "Boyut", width: "Genişlik", height: "Yükseklik", custom: "Özel", format: "Biçim", download: "İndir", preview: "Önizleme" },
  en: { size: "Size", width: "Width", height: "Height", custom: "Custom", format: "Format", download: "Download", preview: "Preview" },
};

export const SIZE_PRESETS: { label: { tr: string; en: string }; w: number; h: number }[] = [
  { label: { tr: "Full HD 1920×1080", en: "Full HD 1920×1080" }, w: 1920, h: 1080 },
  { label: { tr: "Kare 1080×1080", en: "Square 1080×1080" }, w: 1080, h: 1080 },
  { label: { tr: "Hikâye 1080×1920", en: "Story 1080×1920" }, w: 1080, h: 1920 },
  { label: { tr: "Paylaşım 1200×630", en: "Link preview 1200×630" }, w: 1200, h: 630 },
  { label: { tr: "Kapak 1500×500", en: "Header 1500×500" }, w: 1500, h: 500 },
  { label: { tr: "4K 3840×2160", en: "4K 3840×2160" }, w: 3840, h: 2160 },
];

export function useSize(w = 1920, h = 1080) {
  const [size, setSize] = useState({ w, h });
  return { size, setSize };
}

/** Size presets plus free width/height fields. */
export function SizeControls({ size, onChange, presets = SIZE_PRESETS }: { size: { w: number; h: number }; onChange: (s: { w: number; h: number }) => void; presets?: typeof SIZE_PRESETS }) {
  const { locale } = useI18n();
  const c = copy[locale];
  const match = presets.findIndex((p) => p.w === size.w && p.h === size.h);
  return (
    <>
      <Choice<number>
        label={c.size}
        value={match}
        onChange={(i) => i >= 0 && onChange({ w: presets[i].w, h: presets[i].h })}
        options={[...presets.map((p, i) => ({ value: i, label: p.label[locale] })), { value: -1, label: c.custom }]}
      />
      <div className="grid grid-cols-2 gap-3">
        <NumberField label={c.width} value={size.w} min={1} max={8000} unit="px" onChange={(w) => onChange({ ...size, w })} />
        <NumberField label={c.height} value={size.h} min={1} max={8000} unit="px" onChange={(h) => onChange({ ...size, h })} />
      </div>
    </>
  );
}

export async function renderBlob(draw: Draw, w: number, h: number, type: string): Promise<Blob> {
  const canvas = new OffscreenCanvas(Math.max(1, Math.round(w)), Math.max(1, Math.round(h)));
  const g = canvas.getContext("2d")!;
  if (type === "image/jpeg") {
    g.fillStyle = "#fff";
    g.fillRect(0, 0, w, h);
  }
  draw(g, w, h);
  return canvas.convertToBlob({ type, quality: 0.92 });
}

/**
 * Generators make an image from settings alone. The preview is drawn small with the same
 * logical size (so it matches the download), the download at full resolution.
 */
export function Generator({ draw, width, height, controls, name, below, formats = ["image/png", "image/jpeg", "image/webp"] }: { draw: Draw; width: number; height: number; controls: ReactNode; name: string; below?: ReactNode; formats?: Fmt[] }) {
  const c = copy[useI18n().locale];
  const ref = useRef<HTMLCanvasElement>(null);
  const [fmt, setFmt] = useState<Fmt>(formats[0]);
  const w = Math.max(1, Math.min(8000, width || 1));
  const h = Math.max(1, Math.min(8000, height || 1));

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const scale = Math.min(1, 900 / Math.max(w, h));
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = Math.round(w * scale * dpr);
    canvas.height = Math.round(h * scale * dpr);
    const g = canvas.getContext("2d")!;
    g.setTransform(scale * dpr, 0, 0, scale * dpr, 0, 0);
    g.clearRect(0, 0, w, h);
    draw(g, w, h);
  }, [draw, w, h]);

  const ext = { "image/png": "png", "image/jpeg": "jpg", "image/webp": "webp" }[fmt];
  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_300px]">
      <div className="order-2 min-w-0 space-y-6 lg:order-1">
        <figure className="flex justify-center rounded-[12px] border-[1.5px] border-ink bg-[repeating-conic-gradient(var(--line)_0_25%,transparent_0_50%)] bg-[length:16px_16px] p-4">
          <canvas ref={ref} aria-label={c.preview} className="max-h-[65vh] max-w-full rounded-[4px] shadow-[0_2px_12px_rgba(0,0,0,.12)]" style={{ aspectRatio: `${w} / ${h}` }} />
        </figure>
        {below}
      </div>
      <aside className="order-1 space-y-5 self-start rounded-[12px] border-[1.5px] border-ink bg-chalk p-4 lg:order-2">
        {controls}
        {formats.length > 1 && (
          <Choice<Fmt> label={c.format} value={fmt} onChange={setFmt} options={formats.map((f) => ({ value: f, label: f.split("/")[1].replace("jpeg", "JPG").toUpperCase() }))} />
        )}
        <Button className="w-full" variant="primary" onClick={async () => downloadFile(await renderBlob(draw, w, h, fmt), `${name}-${w}x${h}.${ext}`)}>
          {c.download} · {w}×{h}
        </Button>
      </aside>
    </div>
  );
}
