"use client";

import { useEffect, useMemo, useState } from "react";
import { useI18n } from "@/i18n/client";

function useUrl(file: Blob) {
  const url = useMemo(() => URL.createObjectURL(file), [file]);
  useEffect(() => () => URL.revokeObjectURL(url), [url]);
  return url;
}

/** Drag-to-compare preview: the result on the left of the handle, the original on the right. */
export function BeforeAfter({ before, after }: { before: Blob; after: Blob }) {
  const { t } = useI18n();
  const a = useUrl(before);
  const b = useUrl(after);
  const [pos, setPos] = useState(50);
  // Overlaying images of different shapes (a crop, a frame) misleads, so hide the slider then.
  const [ratios, setRatios] = useState<[number, number]>([0, 0]);
  const ratio = (i: 0 | 1) => (e: React.SyntheticEvent<HTMLImageElement>) => {
    const r = e.currentTarget.naturalWidth / e.currentTarget.naturalHeight;
    setRatios((p) => (i ? [p[0], r] : [r, p[1]]));
  };
  if (ratios[0] && ratios[1] && Math.abs(ratios[0] / ratios[1] - 1) > 0.01)
    return null;
  const img = "absolute inset-0 size-full object-contain";
  return (
    <figure className="bg-chalk overflow-hidden rounded-[18px] border border-ink">
      <div className="relative h-[min(60vh,520px)] bg-[repeating-conic-gradient(var(--line)_0_25%,transparent_0_50%)] bg-[length:16px_16px]">
        {/* eslint-disable-next-line @next/next/no-img-element -- local blob preview */}
        <img src={a} alt={t.result.before} className={img} onLoad={ratio(0)} />
        {/* eslint-disable-next-line @next/next/no-img-element -- local blob preview */}
        <img
          src={b}
          alt={t.result.after}
          className={img}
          onLoad={ratio(1)}
          style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
        />
        <div
          className="pointer-events-none absolute inset-y-0 w-0.5 bg-ink"
          style={{ left: `${pos}%` }}
          aria-hidden="true"
        >
          <span className="cat-tile absolute top-1/2 left-1/2 grid size-8 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full text-xs">
            ⇆
          </span>
        </div>
        <span className="bg-paper absolute top-2 left-2 rounded-md border border-ink px-2 py-0.5 text-xs font-semibold">
          {t.result.after}
        </span>
        <span className="bg-paper absolute top-2 right-2 rounded-md border border-ink px-2 py-0.5 text-xs font-semibold">
          {t.result.before}
        </span>
        <input
          type="range"
          min={0}
          max={100}
          value={pos}
          onChange={(e) => setPos(Number(e.currentTarget.value))}
          aria-label={t.result.compare}
          className="absolute inset-0 size-full cursor-ew-resize opacity-0"
        />
      </div>
    </figure>
  );
}
