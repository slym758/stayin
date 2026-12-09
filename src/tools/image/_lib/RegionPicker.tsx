"use client";

import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from "react";
import type { Rect } from "./geometry";

interface Props {
  file: File;
  regions: Rect[];
  onChange: (r: Rect[]) => void;
  removeLabel: string;
  hint: string;
}

const clamp = (v: number) => Math.min(1, Math.max(0, v));

/** Drag on the image to draw rectangles; each one has a remove button. */
export function RegionPicker({ file, regions, onChange, removeLabel, hint }: Props) {
  const frame = useRef<HTMLDivElement>(null);
  const img = useRef<HTMLImageElement>(null);
  const [draft, setDraft] = useState<Rect | null>(null);

  useEffect(() => {
    const url = URL.createObjectURL(file);
    img.current!.src = url;
    return () => URL.revokeObjectURL(url);
  }, [file]);

  const down = (e: ReactPointerEvent) => {
    if (e.button !== 0) return;
    e.preventDefault();
    const box = frame.current!.getBoundingClientRect();
    const sx = clamp((e.clientX - box.left) / box.width);
    const sy = clamp((e.clientY - box.top) / box.height);
    let last: Rect = { x: sx, y: sy, w: 0, h: 0 };
    const move = (ev: PointerEvent) => {
      const x = clamp((ev.clientX - box.left) / box.width);
      const y = clamp((ev.clientY - box.top) / box.height);
      last = { x: Math.min(sx, x), y: Math.min(sy, y), w: Math.abs(x - sx), h: Math.abs(y - sy) };
      setDraft(last);
    };
    const up = () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
      setDraft(null);
      if (last.w > 0.005 && last.h > 0.005) onChange([...regions, last]);
    };
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
  };

  const style = (r: Rect) => ({ left: `${r.x * 100}%`, top: `${r.y * 100}%`, width: `${r.w * 100}%`, height: `${r.h * 100}%` });

  return (
    <div className="mat rounded-[12px] border-[1.5px] border-ink bg-chalk p-4">
      <p className="text-graphite mb-3 text-center text-sm">{hint}</p>
      <div className="flex justify-center">
        <div ref={frame} onPointerDown={down} className="relative cursor-crosshair touch-none select-none">
          {/* eslint-disable-next-line @next/next/no-img-element -- local blob preview */}
          <img ref={img} alt="" draggable={false} className="block max-h-[60vh] max-w-full" />
          {regions.map((r, i) => (
            <div key={i} className="bg-orange/35 absolute border-2 border-orange" style={style(r)}>
              <button
                type="button"
                aria-label={`${removeLabel} ${i + 1}`}
                onPointerDown={(e) => e.stopPropagation()}
                onClick={() => onChange(regions.filter((_, j) => j !== i))}
                className="bg-paper absolute -top-3 -right-3 grid size-6 place-items-center rounded-full border-[1.5px] border-ink text-xs font-bold"
              >
                ×
              </button>
            </div>
          ))}
          {draft && <div className="pointer-events-none absolute border-2 border-dashed border-white bg-white/20" style={style(draft)} />}
        </div>
      </div>
    </div>
  );
}
