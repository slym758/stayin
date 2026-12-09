"use client";

import { useState } from "react";
import { useI18n } from "@/i18n/client";
import { FileTool } from "@/components/tool/FileTool";
import { Choice, Slider } from "@/components/tool/controls";
import type { ToolUiProps } from "@/components/tool/types";
import mod from "./run";
import type { OutputFormat } from "../_lib/canvas";

const copy = {
  tr: { quality: "Kalite", format: "Çıktı biçimi", keep: "Aynı kalsın" },
  en: { quality: "Quality", format: "Output format", keep: "Keep" },
};

export default function CompressImage({ toolId }: ToolUiProps) {
  const { locale } = useI18n();
  const c = copy[locale];
  const [quality, setQuality] = useState(mod.defaults.quality);
  const [format, setFormat] = useState<OutputFormat>(mod.defaults.format);

  return (
    <FileTool
      toolId={toolId}
      compareSizes
      options={{ quality, format }}
      controls={
        <>
          <Slider label={c.quality} value={Math.round(quality * 100)} min={10} max={100} display={(v) => `%${v}`} onChange={(v) => setQuality(v / 100)} />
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
