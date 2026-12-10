"use client";

import { useCallback, useState } from "react";
import { useI18n } from "@/i18n/client";
import { Choice, ColorField, Slider, Toggle } from "@/components/tool/controls";
import { Button } from "@/components/ui/Button";
import { Generator, SizeControls, useSize, type Draw } from "../_lib/Generator";
import { prng } from "../_lib/pixels";

type Kind = "grain" | "static" | "paper";
const copy = {
  tr: { kind: "Doku", grain: "İnce gren", static: "Televizyon karlanması", paper: "Kâğıt", base: "Zemin rengi", amount: "Yoğunluk", color: "Renkli gren", transparent: "Saydam (üst katman olarak kullan)", shuffle: "Yeni tohum" },
  en: { kind: "Texture", grain: "Fine grain", static: "TV static", paper: "Paper", base: "Base colour", amount: "Amount", color: "Colour grain", transparent: "Transparent (use as an overlay)", shuffle: "New seed" },
};

export default function NoiseTexture() {
  const c = copy[useI18n().locale];
  const { size, setSize } = useSize(1024, 1024);
  const [kind, setKind] = useState<Kind>("grain");
  const [base, setBase] = useState("#f3eee4");
  const [amount, setAmount] = useState(30);
  const [color, setColor] = useState(false);
  const [transparent, setTransparent] = useState(false);
  const [seed, setSeed] = useState(1);

  const draw = useCallback<Draw>(
    (g, w, h) => {
      const W = Math.round(w);
      const H = Math.round(h);
      const rand = prng(seed);
      const img = g.createImageData(W, H);
      const d = img.data;
      const [br, bg, bb] = [1, 3, 5].map((i) => parseInt(base.slice(i, i + 2), 16));
      const a = amount / 100;
      for (let y = 0; y < H; y++) {
        // paper: soft horizontal fibres
        const fibre = kind === "paper" ? (rand() - 0.5) * 18 * a : 0;
        for (let x = 0; x < W; x++) {
          const o = (y * W + x) * 4;
          const n = rand() - 0.5;
          if (transparent) {
            const v = n > 0 ? 255 : 0;
            d[o] = d[o + 1] = d[o + 2] = v;
            d[o + 3] = Math.abs(n) * 2 * a * 255;
            continue;
          }
          const s = kind === "static" ? (n + 0.5) * 255 : n * 255 * a + fibre;
          if (kind === "static") {
            const mixv = (v: number) => v * (1 - a) + s * a;
            d[o] = mixv(br);
            d[o + 1] = mixv(bg);
            d[o + 2] = mixv(bb);
          } else if (color) {
            d[o] = br + s * (rand() * 1.4);
            d[o + 1] = bg + s * (rand() * 1.4);
            d[o + 2] = bb + s * (rand() * 1.4);
          } else {
            d[o] = br + s;
            d[o + 1] = bg + s;
            d[o + 2] = bb + s;
          }
          d[o + 3] = 255;
        }
      }
      // putImageData ignores the preview transform, so draw through a temporary canvas.
      const tmp = new OffscreenCanvas(W, H);
      tmp.getContext("2d")!.putImageData(img, 0, 0);
      g.drawImage(tmp, 0, 0, w, h);
    },
    [kind, base, amount, color, transparent, seed],
  );

  return (
    <Generator
      draw={draw}
      width={size.w}
      height={size.h}
      name={`noise-${kind}`}
      formats={transparent ? ["image/png", "image/webp"] : ["image/png", "image/jpeg", "image/webp"]}
      controls={
        <>
          <Choice<Kind> label={c.kind} value={kind} onChange={setKind} options={(["grain", "static", "paper"] as const).map((v) => ({ value: v, label: c[v] }))} />
          <Slider label={c.amount} value={amount} min={2} max={100} onChange={setAmount} />
          <Toggle label={c.transparent} checked={transparent} onChange={setTransparent} />
          {!transparent && <ColorField label={c.base} value={base} onChange={setBase} />}
          {!transparent && kind !== "static" && <Toggle label={c.color} checked={color} onChange={setColor} />}
          <Button className="w-full" onClick={() => setSeed((s) => s + 1)}>{c.shuffle}</Button>
          <SizeControls size={size} onChange={setSize} presets={[{ label: { tr: "Karo 512×512", en: "Tile 512×512" }, w: 512, h: 512 }, { label: { tr: "Karo 1024×1024", en: "Tile 1024×1024" }, w: 1024, h: 1024 }, { label: { tr: "Full HD 1920×1080", en: "Full HD 1920×1080" }, w: 1920, h: 1080 }]} />
        </>
      }
    />
  );
}
