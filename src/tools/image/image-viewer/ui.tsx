"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Minus, Plus } from "lucide-react";
import { useI18n } from "@/i18n/client";
import { formatBytes } from "@/core/files";
import { Choice } from "@/components/tool/controls";
import { Button } from "@/components/ui/Button";
import type { ToolUiProps } from "@/components/tool/types";
import { IMAGE_TYPES, ToolLayout, useBlobUrl, useImages } from "../_lib/ImageInput";

type Bg = "checker" | "light" | "dark";
const copy = {
  tr: { fit: "Sığdır", actual: "Gerçek boyut", zoomIn: "Yakınlaştır", zoomOut: "Uzaklaştır", bg: "Arka plan", checker: "Dama", light: "Açık", dark: "Koyu", prev: "Önceki", next: "Sonraki", hint: "Tekerlekle yakınlaştır, sürükleyerek gez. Klavye: ← → resim değiştirir, + − yakınlaştırır, 0 sığdırır." },
  en: { fit: "Fit", actual: "Actual size", zoomIn: "Zoom in", zoomOut: "Zoom out", bg: "Background", checker: "Checker", light: "Light", dark: "Dark", prev: "Previous", next: "Next", hint: "Wheel to zoom, drag to pan. Keys: ← → switch images, + − zoom, 0 fits." },
};

export default function ImageViewer({ toolId }: ToolUiProps) {
  const { locale } = useI18n();
  const c = copy[locale];
  const { files, setFiles, picker } = useImages(toolId, true, [...IMAGE_TYPES, "image/svg+xml", "image/x-icon"]);
  const [index, setIndex] = useState(0);
  const file = files[Math.min(index, files.length - 1)];
  const url = useBlobUrl(file);
  const box = useRef<HTMLDivElement>(null);
  const [nat, setNat] = useState({ w: 0, h: 0 });
  const [zoom, setZoom] = useState<number | "fit">("fit");
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [bg, setBg] = useState<Bg>("checker");
  const [boxSize, setBoxSize] = useState({ w: 800, h: 600 });

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setBoxSize({ w: e.contentRect.width, h: e.contentRect.height }));
    ro.observe(el);
    return () => ro.disconnect();
  }, [file]);

  const fitScale = nat.w ? Math.min(1, boxSize.w / nat.w, boxSize.h / nat.h) : 1;
  const scale = zoom === "fit" ? fitScale : zoom;
  const zoomTo = (z: number | "fit") => {
    setZoom(z === "fit" ? "fit" : Math.min(32, Math.max(0.05, z)));
    if (z === "fit") setPan({ x: 0, y: 0 });
  };
  const go = (d: number) => {
    setIndex((i) => (i + d + files.length) % files.length);
    zoomTo("fit");
  };

  useEffect(() => {
    if (!files.length) return;
    const key = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement).closest("input, textarea, select")) return;
      if (e.key === "ArrowRight") go(1);
      else if (e.key === "ArrowLeft") go(-1);
      else if (e.key === "+" || e.key === "=") zoomTo(scale * 1.25);
      else if (e.key === "-") zoomTo(scale / 1.25);
      else if (e.key === "0") zoomTo("fit");
      else return;
      e.preventDefault();
    };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  });

  if (!file) return picker;
  const bgClass = bg === "checker" ? "bg-[repeating-conic-gradient(#d9d5cc_0_25%,#ffffff_0_50%)] bg-[length:20px_20px]" : bg === "light" ? "bg-white" : "bg-[#111110]";

  return (
    <ToolLayout
      onReset={() => {
        setFiles([]);
        setIndex(0);
      }}
      aside={
        <>
          <div className="grid grid-cols-2 gap-2">
            <Button aria-label={c.zoomOut} onClick={() => zoomTo(scale / 1.25)}><Minus size={16} aria-hidden="true" /></Button>
            <Button aria-label={c.zoomIn} onClick={() => zoomTo(scale * 1.25)}><Plus size={16} aria-hidden="true" /></Button>
            <Button onClick={() => zoomTo("fit")}>{c.fit}</Button>
            <Button onClick={() => zoomTo(1)}>{c.actual}</Button>
          </div>
          <p className="text-center font-mono text-sm">%{Math.round(scale * 100)}</p>
          <Choice<Bg> label={c.bg} value={bg} onChange={setBg} options={(["checker", "light", "dark"] as const).map((v) => ({ value: v, label: c[v] }))} />
          <dl className="grid grid-cols-[auto_1fr] gap-x-3 gap-y-1 text-sm">
            <dt className="text-graphite">{locale === "tr" ? "Ad" : "Name"}</dt><dd className="truncate font-mono">{file.name}</dd>
            <dt className="text-graphite">{locale === "tr" ? "Ölçü" : "Size"}</dt><dd className="font-mono">{nat.w} × {nat.h}</dd>
            <dt className="text-graphite">{locale === "tr" ? "Dosya" : "File"}</dt><dd className="font-mono">{formatBytes(file.size, locale)}</dd>
          </dl>
          <p className="text-graphite text-xs">{c.hint}</p>
        </>
      }
    >
      <div
        ref={box}
        className={`relative h-[70vh] cursor-grab touch-none overflow-hidden rounded-[12px] border-[1.5px] border-ink active:cursor-grabbing ${bgClass}`}
        onWheel={(e) => zoomTo(scale * (e.deltaY < 0 ? 1.15 : 1 / 1.15))}
        onPointerDown={(e) => {
          const sx = e.clientX - pan.x;
          const sy = e.clientY - pan.y;
          const move = (ev: PointerEvent) => setPan({ x: ev.clientX - sx, y: ev.clientY - sy });
          const up = () => {
            window.removeEventListener("pointermove", move);
            window.removeEventListener("pointerup", up);
          };
          window.addEventListener("pointermove", move);
          window.addEventListener("pointerup", up);
        }}
      >
        {url && (
          // eslint-disable-next-line @next/next/no-img-element -- local blob preview
          <img
            src={url}
            alt={file.name}
            draggable={false}
            onLoad={(e) => setNat({ w: e.currentTarget.naturalWidth, h: e.currentTarget.naturalHeight })}
            className="absolute top-1/2 left-1/2 max-w-none select-none"
            style={{ width: nat.w * scale || undefined, transform: `translate(calc(-50% + ${pan.x}px), calc(-50% + ${pan.y}px))`, imageRendering: scale > 2 ? "pixelated" : "auto" }}
          />
        )}
        {files.length > 1 && (
          <>
            <button type="button" aria-label={c.prev} onClick={() => go(-1)} onPointerDown={(e) => e.stopPropagation()} className="bg-paper absolute top-1/2 left-2 grid size-10 -translate-y-1/2 place-items-center rounded-full border-[1.5px] border-ink"><ChevronLeft size={18} aria-hidden="true" /></button>
            <button type="button" aria-label={c.next} onClick={() => go(1)} onPointerDown={(e) => e.stopPropagation()} className="bg-paper absolute top-1/2 right-2 grid size-10 -translate-y-1/2 place-items-center rounded-full border-[1.5px] border-ink"><ChevronRight size={18} aria-hidden="true" /></button>
            <span className="bg-paper absolute bottom-2 left-1/2 -translate-x-1/2 rounded-md border-[1.5px] border-ink px-2 py-0.5 font-mono text-xs">{index + 1} / {files.length}</span>
          </>
        )}
      </div>
    </ToolLayout>
  );
}
