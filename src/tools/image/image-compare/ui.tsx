"use client";

import { useEffect, useState } from "react";
import { useI18n } from "@/i18n/client";
import { formatBytes } from "@/core/files";
import { Dropzone } from "@/components/tool/Dropzone";
import { BeforeAfter } from "@/components/tool/BeforeAfter";
import { Choice, Slider } from "@/components/tool/controls";
import type { ToolUiProps } from "@/components/tool/types";
import { diff } from "../_lib/analyze";
import { IMAGE_TYPES, Panel, ToolLayout, useBlobUrl, useImages } from "../_lib/ImageInput";

const copy = {
  tr: {
    first: "1. resim (önce)", second: "2. resim (sonra)", mode: "Görünüm", slider: "Kaydırıcı", side: "Yan yana", diff: "Fark haritası", tolerance: "Hassasiyet",
    changed: "farklı piksel", same: "Resimler piksel piksel aynı.", sizeNote: "Ölçüler farklı; 2. resim karşılaştırma için 1. resmin ölçüsüne getirildi.", working: "Karşılaştırılıyor…", diffHint: "Turuncu pikseller değişen yerler.",
  },
  en: {
    first: "Image 1 (before)", second: "Image 2 (after)", mode: "View", slider: "Slider", side: "Side by side", diff: "Difference map", tolerance: "Tolerance",
    changed: "pixels differ", same: "The images are identical pixel for pixel.", sizeNote: "Sizes differ; image 2 was scaled to image 1's size for the comparison.", working: "Comparing…", diffHint: "Orange pixels are where they differ.",
  },
};
type Mode = "slider" | "side" | "diff";

async function pixels(file: File, w?: number, h?: number) {
  const b = await createImageBitmap(file);
  const W = w ?? b.width;
  const H = h ?? b.height;
  const c = new OffscreenCanvas(W, H);
  const g = c.getContext("2d", { willReadFrequently: true })!;
  g.drawImage(b, 0, 0, W, H);
  const size = { w: b.width, h: b.height };
  b.close();
  return { img: { data: g.getImageData(0, 0, W, H).data, width: W, height: H }, size };
}

export default function ImageCompare({ toolId }: ToolUiProps) {
  const { locale } = useI18n();
  const c = copy[locale];
  const { files, setFiles } = useImages(toolId, true);
  const [a, b] = files;
  const [mode, setMode] = useState<Mode>("slider");
  const [tolerance, setTolerance] = useState(16);
  const [res, setRes] = useState<{ key: string; changed: number; png: Blob; mismatch: boolean } | null>(null);
  const ua = useBlobUrl(a);
  const ub = useBlobUrl(b);
  const key = a && b ? `${a.name}${a.size}|${b.name}${b.size}|${tolerance}` : "";

  useEffect(() => {
    if (!a || !b) return;
    let live = true;
    (async () => {
      const pa = await pixels(a);
      const pb = await pixels(b, pa.img.width, pa.img.height);
      const d = diff(pa.img, pb.img, tolerance);
      const canvas = new OffscreenCanvas(d.img.width, d.img.height);
      canvas.getContext("2d")!.putImageData(new ImageData(new Uint8ClampedArray(d.img.data), d.img.width, d.img.height), 0, 0);
      const png = await canvas.convertToBlob({ type: "image/png" });
      if (live) setRes({ key, changed: d.changed, png, mismatch: pa.size.w !== pb.size.w || pa.size.h !== pb.size.h });
    })();
    return () => {
      live = false;
    };
  }, [a, b, tolerance, key]);
  const ud = useBlobUrl(res?.key === key ? res.png : null);

  const add = (slot: 0 | 1) => (f: File[]) => setFiles((p) => (slot === 0 ? [f[0], p[1]] : [p[0], f[0]]).filter(Boolean) as File[]);
  if (!a || !b) {
    return (
      <div className="grid gap-4 md:grid-cols-2">
        {[0, 1].map((i) => (
          <div key={i}>
            <p className="mb-2 font-semibold">{i ? c.second : c.first}</p>
            {files[i] ? <p className="rounded-[12px] border-[1.5px] border-ink bg-chalk p-4 font-mono text-sm">{files[i].name} · {formatBytes(files[i].size, locale)}</p> : <Dropzone compact accepts={IMAGE_TYPES} onFiles={add(i as 0 | 1)} />}
          </div>
        ))}
      </div>
    );
  }
  const ready = res?.key === key;
  return (
    <ToolLayout
      onReset={() => setFiles([])}
      aside={
        <>
          <Choice<Mode> label={c.mode} value={mode} onChange={setMode} options={(["slider", "side", "diff"] as const).map((v) => ({ value: v, label: c[v] }))} />
          <Slider label={c.tolerance} value={tolerance} min={0} max={100} onChange={setTolerance} />
          {ready && <p className="text-sm"><span className="font-mono text-lg font-semibold">%{(res.changed * 100).toFixed(2)}</span> {c.changed}</p>}
          {ready && res.changed === 0 && <p className="text-sm">{c.same}</p>}
          {ready && res.mismatch && <p className="text-graphite text-xs">{c.sizeNote}</p>}
        </>
      }
    >
      {mode === "slider" && <BeforeAfter before={a} after={b} />}
      {mode === "side" && (
        <div className="grid gap-3 sm:grid-cols-2">
          {[ua, ub].map((u, i) => (
            <Panel key={i} title={i ? c.second : c.first}>
              {/* eslint-disable-next-line @next/next/no-img-element -- local blob preview */}
              {u && <img src={u} alt="" className="mx-auto max-h-[60vh]" />}
            </Panel>
          ))}
        </div>
      )}
      {mode === "diff" && (
        <Panel title={c.diff}>
          <p className="text-graphite mb-3 text-sm">{c.diffHint}</p>
          {/* eslint-disable-next-line @next/next/no-img-element -- local blob preview */}
          {ud ? <img src={ud} alt={c.diff} className="mx-auto max-h-[60vh]" /> : <p>{c.working}</p>}
        </Panel>
      )}
    </ToolLayout>
  );
}
