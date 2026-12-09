"use client";

import { useState } from "react";
import { useI18n } from "@/i18n/client";
import { FileTool } from "@/components/tool/FileTool";
import { Choice, NumberField } from "@/components/tool/controls";
import type { ToolUiProps } from "@/components/tool/types";
import mod from "./run";
import type { OutputFormat } from "../_lib/canvas";

const copy = {
  tr: { width: "En fazla genişlik", height: "En fazla yükseklik", presets: "Hazır ölçüler", format: "Çıktı biçimi", keep: "Aynı kalsın" },
  en: { width: "Max width", height: "Max height", presets: "Presets", format: "Output format", keep: "Keep" },
};

const presets = [
  { label: "1080", w: 1080, h: 1080 },
  { label: "1920", w: 1920, h: 1920 },
  { label: "HD 1280×720", w: 1280, h: 720 },
  { label: "512", w: 512, h: 512 },
];

export default function ResizeImage({ toolId }: ToolUiProps) {
  const { locale } = useI18n();
  const c = copy[locale];
  const [width, setWidth] = useState(mod.defaults.width);
  const [height, setHeight] = useState(mod.defaults.height);
  const [format, setFormat] = useState<OutputFormat>(mod.defaults.format);
  const preset = presets.find((p) => p.w === width && p.h === height)?.label ?? "";

  return (
    <FileTool
      toolId={toolId}
      options={{ width, height, format }}
      controls={
        <>
          <Choice
            label={c.presets}
            value={preset}
            onChange={(label) => {
              const p = presets.find((x) => x.label === label)!;
              setWidth(p.w);
              setHeight(p.h);
            }}
            options={presets.map((p) => ({ value: p.label, label: p.label }))}
          />
          <div className="grid grid-cols-2 gap-3">
            <NumberField label={c.width} value={width} min={1} max={16384} unit="px" onChange={setWidth} />
            <NumberField label={c.height} value={height} min={1} max={16384} unit="px" onChange={setHeight} />
          </div>
          <Choice
            label={c.format}
            value={format}
            onChange={setFormat}
            options={[
              { value: "keep", label: c.keep },
              { value: "image/webp", label: "WebP" },
              { value: "image/jpeg", label: "JPG" },
              { value: "image/png", label: "PNG" },
            ]}
          />
        </>
      }
    />
  );
}
