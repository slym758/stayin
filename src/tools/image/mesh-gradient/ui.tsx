"use client";

import { useCallback, useState } from "react";
import { useI18n } from "@/i18n/client";
import { ColorField, Slider } from "@/components/tool/controls";
import { Button } from "@/components/ui/Button";
import { Generator, SizeControls, useSize, type Draw } from "../_lib/Generator";
import { prng } from "../_lib/pixels";

const copy = {
  tr: { shuffle: "Karıştır", base: "Zemin rengi", color: "Renk", softness: "Yumuşaklık", grain: "Gren" },
  en: { shuffle: "Shuffle", base: "Base colour", color: "Colour", softness: "Softness", grain: "Grain" },
};

/** Soft radial blobs at seeded positions, blended for a "mesh" look, with optional grain. */
export default function MeshGradient() {
  const c = copy[useI18n().locale];
  const { size, setSize } = useSize();
  const [seed, setSeed] = useState(7);
  const [base, setBase] = useState("#f3eee4");
  const [colors, setColors] = useState(["#c7bff3", "#f8c79e", "#aee0c8", "#f3b3c5"]);
  const [softness, setSoftness] = useState(70);
  const [grain, setGrain] = useState(8);

  const draw = useCallback<Draw>(
    (g, w, h) => {
      const rand = prng(seed);
      g.fillStyle = base;
      g.fillRect(0, 0, w, h);
      const r = Math.hypot(w, h) * (0.25 + softness / 250);
      for (let i = 0; i < colors.length * 2; i++) {
        const col = colors[i % colors.length];
        const x = rand() * w;
        const y = rand() * h;
        const grad = g.createRadialGradient(x, y, 0, x, y, r);
        grad.addColorStop(0, col);
        grad.addColorStop(1, col + "00");
        g.fillStyle = grad;
        g.fillRect(0, 0, w, h);
      }
      if (grain > 0) {
        // A small noise tile repeated is plenty and keeps big sizes fast.
        const t = 128;
        const tile = new OffscreenCanvas(t, t);
        const tg = tile.getContext("2d")!;
        const d = tg.createImageData(t, t);
        const n = prng(seed + 1);
        for (let i = 0; i < d.data.length; i += 4) {
          const v = n() * 255;
          d.data[i] = d.data[i + 1] = d.data[i + 2] = v;
          d.data[i + 3] = (grain / 100) * 255;
        }
        tg.putImageData(d, 0, 0);
        g.save();
        g.globalCompositeOperation = "overlay";
        g.fillStyle = g.createPattern(tile, "repeat")!;
        g.fillRect(0, 0, w, h);
        g.restore();
      }
    },
    [seed, base, colors, softness, grain],
  );

  return (
    <Generator
      draw={draw}
      width={size.w}
      height={size.h}
      name="mesh-gradient"
      controls={
        <>
          <Button className="w-full" onClick={() => setSeed((s) => s + 1)}>{c.shuffle}</Button>
          <ColorField label={c.base} value={base} onChange={setBase} />
          {colors.map((col, i) => (
            <ColorField key={i} label={`${c.color} ${i + 1}`} value={col} onChange={(v) => setColors((p) => p.map((x, j) => (j === i ? v : x)))} />
          ))}
          <Slider label={c.softness} value={softness} min={0} max={100} onChange={setSoftness} />
          <Slider label={c.grain} value={grain} min={0} max={40} onChange={setGrain} />
          <SizeControls size={size} onChange={setSize} />
        </>
      }
    />
  );
}
