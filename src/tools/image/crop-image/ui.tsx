"use client";

import { useState } from "react";
import { useI18n } from "@/i18n/client";
import { FileTool } from "@/components/tool/FileTool";
import { Choice } from "@/components/tool/controls";
import { Button } from "@/components/ui/Button";
import type { ToolUiProps } from "@/components/tool/types";
import { CropBox } from "../_lib/CropBox";
import { fractionToPixels, initialRect, parseRatio, type Rect } from "../_lib/geometry";

const copy = {
  tr: { ratio: "Oran", free: "Serbest", size: "Kırpılan alan", reset: "Kutuyu sıfırla", box: "Kırpma kutusu", many: "Birden çok resim seçtin: kutu ilk resimde ayarlanır, aynı oranlarla hepsine uygulanır.", keys: "Ok tuşları kutuyu taşır, Shift + ok boyutunu değiştirir." },
  en: { ratio: "Ratio", free: "Free", size: "Crop area", reset: "Reset box", box: "Crop box", many: "You chose several images: set the box on the first, it is applied to all at the same proportions.", keys: "Arrow keys move the box, Shift + arrows resize it." },
};
const RATIOS = ["free", "1:1", "4:5", "3:4", "2:3", "9:16", "4:3", "3:2", "16:9"];

export default function CropImage({ toolId }: ToolUiProps) {
  const c = copy[useI18n().locale];
  const [ratio, setRatio] = useState("free");
  const [rect, setRect] = useState<Rect>(initialRect(null));
  const [nat, setNat] = useState({ width: 1, height: 1 });
  const aspectOf = (r: string, n = nat) => {
    const v = parseRatio(r);
    return v ? (v * n.height) / n.width : null;
  };
  const aspect = aspectOf(ratio);
  const px = fractionToPixels(rect, nat.width, nat.height);
  const round = (r: Rect) => ({ x: +r.x.toFixed(4), y: +r.y.toFixed(4), w: +r.w.toFixed(4), h: +r.h.toFixed(4) });

  return (
    <FileTool
      toolId={toolId}
      options={round(rect)}
      stage={(files) => (
        <CropBox
          file={files[0]}
          rect={rect}
          onChange={setRect}
          aspect={aspect}
          label={c.box}
          onNatural={(n) => {
            setNat(n);
            setRect(initialRect(aspectOf(ratio, n)));
          }}
        />
      )}
      controls={
        <>
          <Choice
            label={c.ratio}
            value={ratio}
            onChange={(r) => {
              setRatio(r);
              setRect(initialRect(aspectOf(r)));
            }}
            options={RATIOS.map((r) => ({ value: r, label: r === "free" ? c.free : r }))}
          />
          <p className="text-sm">
            <span className="font-medium">{c.size}: </span>
            <span className="font-mono">{px.w} × {px.h} px</span>
          </p>
          <Button className="w-full" onClick={() => setRect(initialRect(aspect))}>{c.reset}</Button>
          <p className="text-graphite text-xs">{c.keys}</p>
          <p className="text-graphite text-xs">{c.many}</p>
        </>
      }
    />
  );
}
