"use client";

import { useEffect, useRef, useState } from "react";
import { Camera, ChevronLeft, ChevronRight } from "lucide-react";
import { useI18n } from "@/i18n/client";
import { takeHandoff } from "@/core/handoff";
import { Dropzone } from "@/components/tool/Dropzone";
import { ResultFiles } from "@/components/tool/ResultFiles";
import { Choice } from "@/components/tool/controls";
import { Button } from "@/components/ui/Button";
import { useTool } from "@/components/CatalogProvider";
import type { ToolUiProps } from "@/components/tool/types";
import { formatTime } from "../_lib/wav";

const copy = {
  tr: { grab: "Bu kareyi al", back: "Bir kare geri", fwd: "Bir kare ileri", format: "Biçim", other: "Başka video", failed: "Bu video bu tarayıcıda oynatılamıyor." },
  en: { grab: "Grab this frame", back: "One frame back", fwd: "One frame forward", format: "Format", other: "Another video", failed: "This browser cannot play this video." },
};

const FRAME = 1 / 30;

export default function VideoFrames({ toolId }: ToolUiProps) {
  const c = copy[useI18n().locale];
  const meta = useTool(toolId);
  const [src, setSrc] = useState<{ file: File; url: string } | null>(() => {
    const f = takeHandoff(toolId)?.[0];
    return f ? { file: f, url: URL.createObjectURL(f) } : null;
  });
  const file = src?.file;
  const setFile = (f: File | null) => setSrc(f ? { file: f, url: URL.createObjectURL(f) } : null);
  const [failed, setFailed] = useState(false);
  const [type, setType] = useState<"image/png" | "image/jpeg">("image/png");
  const [frames, setFrames] = useState<File[]>([]);
  const video = useRef<HTMLVideoElement>(null);

  useEffect(() => () => { if (src) URL.revokeObjectURL(src.url); }, [src]);

  if (!file) return <Dropzone accepts={meta.accepts} onFiles={(f) => setFile(f[0])} />;

  const step = (d: number) => {
    const v = video.current!;
    v.pause();
    v.currentTime = Math.max(0, Math.min(v.duration, v.currentTime + d));
  };
  const grab = async () => {
    const v = video.current!;
    const canvas = document.createElement("canvas");
    canvas.width = v.videoWidth;
    canvas.height = v.videoHeight;
    canvas.getContext("2d")!.drawImage(v, 0, 0);
    const blob = await new Promise<Blob | null>((r) => canvas.toBlob(r, type, 0.92));
    if (!blob) return;
    const stamp = formatTime(v.currentTime).replace(/[:.]/g, "-");
    const base = file.name.replace(/\.[^.]+$/, "");
    setFrames((f) => [...f, new File([blob], `${base}-${stamp}.${type === "image/png" ? "png" : "jpg"}`, { type })]);
  };

  return (
    <div className="space-y-4">
      {failed ? (
        <p role="alert" className="text-danger">{c.failed}</p>
      ) : (
        <video ref={video} src={src?.url} controls playsInline onError={() => setFailed(true)} className="border-ink max-h-[60vh] w-full rounded-[12px] border-[1.5px] bg-black" />
      )}
      <div className="flex flex-wrap items-end gap-3">
        <Button aria-label={c.back} onClick={() => step(-FRAME)}><ChevronLeft size={16} aria-hidden="true" /></Button>
        <Button aria-label={c.fwd} onClick={() => step(FRAME)}><ChevronRight size={16} aria-hidden="true" /></Button>
        <Button variant="primary" disabled={failed} onClick={() => void grab()}><Camera size={16} aria-hidden="true" />{c.grab}</Button>
        <Choice label={c.format} value={type} onChange={setType} options={[{ value: "image/png", label: "PNG" }, { value: "image/jpeg", label: "JPG" }]} />
        <Button onClick={() => { setFile(null); setFrames([]); setFailed(false); }}>{c.other}</Button>
      </div>
      {frames.length > 0 && <ResultFiles toolId={toolId} inputs={[]} outputs={frames} />}
    </div>
  );
}
