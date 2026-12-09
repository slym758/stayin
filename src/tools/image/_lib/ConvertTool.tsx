"use client";

import { useState } from "react";
import { useI18n } from "@/i18n/client";
import { FileTool } from "@/components/tool/FileTool";
import { Slider } from "@/components/tool/controls";
import type { Target } from "./convert";

const copy = {
  tr: { quality: "Kalite", lossless: "PNG kayıpsızdır: kalite ayarı gerekmez, saydamlık korunur.", jpg: "JPG saydamlığı desteklemez; saydam alanlar beyaz olur." },
  en: { quality: "Quality", lossless: "PNG is lossless: no quality setting needed, transparency is kept.", jpg: "JPG has no transparency; transparent areas turn white." },
};

export function ConvertTool({ toolId, to }: { toolId: string; to: Target }) {
  const c = copy[useI18n().locale];
  const [quality, setQuality] = useState(0.92);
  return (
    <FileTool
      toolId={toolId}
      compareSizes
      options={{ quality }}
      controls={
        to === "image/png" ? (
          <p className="text-graphite text-sm">{c.lossless}</p>
        ) : (
          <>
            <Slider label={c.quality} value={Math.round(quality * 100)} min={10} max={100} display={(v) => `%${v}`} onChange={(v) => setQuality(v / 100)} />
            {to === "image/jpeg" && <p className="text-graphite text-sm">{c.jpg}</p>}
          </>
        )
      }
    />
  );
}
