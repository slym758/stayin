"use client";

import { useState } from "react";
import { useI18n } from "@/i18n/client";
import { FileTool } from "@/components/tool/FileTool";
import { Choice, Slider } from "@/components/tool/controls";
import type { ToolUiProps } from "@/components/tool/types";
import mod, { type Target } from "./run";

const copy = { tr: { to: "Şuna dönüştür", quality: "Kalite" }, en: { to: "Convert to", quality: "Quality" } };

export default function ConvertImage({ toolId }: ToolUiProps) {
  const c = copy[useI18n().locale];
  const [to, setTo] = useState<Target>(mod.defaults.to);
  const [quality, setQuality] = useState(mod.defaults.quality);
  return (
    <FileTool
      toolId={toolId}
      options={{ to, quality }}
      controls={
        <>
          <Choice label={c.to} value={to} onChange={setTo} options={[{ value: "image/png", label: "PNG" }, { value: "image/jpeg", label: "JPG" }, { value: "image/webp", label: "WebP" }]} />
          {to !== "image/png" && <Slider label={c.quality} value={Math.round(quality * 100)} min={10} max={100} display={(v) => `%${v}`} onChange={(v) => setQuality(v / 100)} />}
        </>
      }
    />
  );
}
