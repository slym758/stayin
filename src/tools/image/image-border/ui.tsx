"use client";

import { useState } from "react";
import { useI18n } from "@/i18n/client";
import { FileTool } from "@/components/tool/FileTool";
import { Choice, ColorField, Slider } from "@/components/tool/controls";
import type { ToolUiProps } from "@/components/tool/types";
import type { FrameStyle } from "./run";

const copy = {
  tr: { style: "Stil", even: "Düz çerçeve", polaroid: "Polaroid", shadow: "Gölgeli paspartu", width: "Kalınlık", color: "Renk", radius: "Resim köşeleri", square: "Keskin" },
  en: { style: "Style", even: "Plain frame", polaroid: "Polaroid", shadow: "Mat with shadow", width: "Thickness", color: "Colour", radius: "Image corners", square: "Sharp" },
};

export default function ImageBorder({ toolId }: ToolUiProps) {
  const c = copy[useI18n().locale];
  const [style, setStyle] = useState<FrameStyle>("even");
  const [width, setWidth] = useState(4);
  const [color, setColor] = useState("#ffffff");
  const [radius, setRadius] = useState(0);
  return (
    <FileTool
      toolId={toolId}
      options={{ style, width, color, radius }}
      controls={
        <>
          <Choice<FrameStyle> label={c.style} value={style} onChange={setStyle} options={(["even", "polaroid", "shadow"] as const).map((v) => ({ value: v, label: c[v] }))} />
          <Slider label={c.width} value={width} min={1} max={20} step={0.5} display={(v) => `%${v}`} onChange={setWidth} />
          <ColorField label={c.color} value={color} onChange={setColor} />
          <Slider label={c.radius} value={radius} min={0} max={20} display={(v) => (v ? `%${v}` : c.square)} onChange={setRadius} />
        </>
      }
    />
  );
}
