"use client";

import { useEffect, useRef, type PointerEvent as ReactPointerEvent } from "react";
import { dragRect, type Handle, type Rect } from "./geometry";

interface Props {
  file: File;
  rect: Rect;
  onChange: (r: Rect) => void;
  /** Width/height in fraction units, or null for free. */
  aspect: number | null;
  onNatural: (size: { width: number; height: number }) => void;
  label: string;
}

const CORNERS: { h: Exclude<Handle, "move">; cls: string }[] = [
  { h: "nw", cls: "-left-2 -top-2 cursor-nwse-resize" },
  { h: "ne", cls: "-right-2 -top-2 cursor-nesw-resize" },
  { h: "sw", cls: "-left-2 -bottom-2 cursor-nesw-resize" },
  { h: "se", cls: "-right-2 -bottom-2 cursor-nwse-resize" },
];

/** The image with a draggable, resizable crop box. Keyboard: arrows move, Shift+arrows resize. */
export function CropBox({ file, rect, onChange, aspect, onNatural, label }: Props) {
  const frame = useRef<HTMLDivElement>(null);
  const img = useRef<HTMLImageElement>(null);

  // A fresh URL per effect run, so a re-run (Strict Mode, new file) never shows a revoked one.
  useEffect(() => {
    const url = URL.createObjectURL(file);
    img.current!.src = url;
    return () => URL.revokeObjectURL(url);
  }, [file]);

  const start = (handle: Handle) => (e: ReactPointerEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const box = frame.current!.getBoundingClientRect();
    const from = rect;
    const sx = e.clientX;
    const sy = e.clientY;
    const move = (ev: PointerEvent) => onChange(dragRect(from, handle, (ev.clientX - sx) / box.width, (ev.clientY - sy) / box.height, aspect));
    const up = () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
    };
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
  };

  const onKey = (e: React.KeyboardEvent) => {
    const step = 0.01;
    const d = { ArrowLeft: [-step, 0], ArrowRight: [step, 0], ArrowUp: [0, -step], ArrowDown: [0, step] }[e.key];
    if (!d) return;
    e.preventDefault();
    onChange(dragRect(rect, e.shiftKey ? "se" : "move", d[0], d[1], aspect));
  };

  return (
    <div className="mat flex justify-center rounded-[12px] border-[1.5px] border-ink bg-chalk p-4">
      <div ref={frame} className="relative touch-none select-none overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          ref={img}
          alt=""
          draggable={false}
          className="block max-h-[60vh] max-w-full"
          onLoad={(e) => onNatural({ width: e.currentTarget.naturalWidth, height: e.currentTarget.naturalHeight })}
        />
        <div
          role="slider"
          tabIndex={0}
          aria-label={label}
          aria-valuenow={Math.round(rect.w * 100)}
          aria-valuetext={`${Math.round(rect.w * 100)}% × ${Math.round(rect.h * 100)}%`}
          onPointerDown={start("move")}
          onKeyDown={onKey}
          className="focus-visible:outline-orange absolute cursor-move border-2 border-white outline-offset-2 focus-visible:outline-2"
          style={{
            left: `${rect.x * 100}%`,
            top: `${rect.y * 100}%`,
            width: `${rect.w * 100}%`,
            height: `${rect.h * 100}%`,
            boxShadow: "0 0 0 9999px rgba(26,25,21,.55)",
          }}
        >
          <div className="pointer-events-none absolute inset-0 grid grid-cols-3 grid-rows-3">
            {Array.from({ length: 9 }, (_, i) => (
              <span key={i} className="border-[0.5px] border-white/40" />
            ))}
          </div>
          {CORNERS.map(({ h, cls }) => (
            <span key={h} onPointerDown={start(h)} className={`bg-orange absolute size-4 rounded-full border-2 border-white ${cls}`} />
          ))}
        </div>
      </div>
    </div>
  );
}
