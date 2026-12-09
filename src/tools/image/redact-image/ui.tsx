"use client";

import { useState } from "react";
import { useI18n } from "@/i18n/client";
import { FileTool } from "@/components/tool/FileTool";
import { Choice, ColorField, Slider } from "@/components/tool/controls";
import { Button } from "@/components/ui/Button";
import type { ToolUiProps } from "@/components/tool/types";
import { RegionPicker } from "../_lib/RegionPicker";
import type { Rect } from "../_lib/geometry";
import type { RedactMode } from "./run";

const copy = {
  tr: {
    mode: "Yöntem", black: "Siyah kutu", pixelate: "Piksellendir", blur: "Bulanıklaştır", color: "Kutu rengi", strength: "Güç",
    hint: "Gizlemek istediğin alanların üzerinden sürükleyerek kutu çiz.", remove: "Alanı kaldır", clear: "Bütün alanları temizle",
    count: "alan seçildi", safe: "Kesin gizlilik için siyah kutu kullan: piksellendirme ve bulanıklık bazı durumlarda kısmen geri çözülebilir.",
    many: "Alanlar ilk resimde çizilir ve aynı oranlarla bütün resimlere uygulanır.",
  },
  en: {
    mode: "Method", black: "Black box", pixelate: "Pixelate", blur: "Blur", color: "Box colour", strength: "Strength",
    hint: "Drag over the areas you want to hide to draw boxes.", remove: "Remove area", clear: "Clear all areas",
    count: "areas selected", safe: "For real privacy use the black box: pixelation and blur can sometimes be partly reversed.",
    many: "Areas are drawn on the first image and applied to all images at the same proportions.",
  },
};

export default function RedactImage({ toolId, initial = "black" }: ToolUiProps & { initial?: RedactMode }) {
  const c = copy[useI18n().locale];
  const [regions, setRegions] = useState<Rect[]>([]);
  const [mode, setMode] = useState<RedactMode>(initial);
  const [color, setColor] = useState("#000000");
  const [strength, setStrength] = useState(5);
  const round = regions.map((r) => ({ x: +r.x.toFixed(4), y: +r.y.toFixed(4), w: +r.w.toFixed(4), h: +r.h.toFixed(4) }));
  return (
    <FileTool
      toolId={toolId}
      options={{ regions: round, mode, color, strength }}
      stage={(files) => <RegionPicker file={files[0]} regions={regions} onChange={setRegions} removeLabel={c.remove} hint={c.hint} />}
      controls={
        <>
          <Choice<RedactMode> label={c.mode} value={mode} onChange={setMode} options={(["black", "pixelate", "blur"] as const).map((v) => ({ value: v, label: c[v] }))} />
          {mode === "black" ? (
            <ColorField label={c.color} value={color} onChange={setColor} />
          ) : (
            <Slider label={c.strength} value={strength} min={1} max={10} onChange={setStrength} />
          )}
          <p className="text-sm">
            <span className="font-mono font-semibold">{regions.length}</span> {c.count}
          </p>
          {regions.length > 0 && <Button className="w-full" onClick={() => setRegions([])}>{c.clear}</Button>}
          <p className="text-graphite text-xs">{c.safe}</p>
          <p className="text-graphite text-xs">{c.many}</p>
        </>
      }
    />
  );
}
