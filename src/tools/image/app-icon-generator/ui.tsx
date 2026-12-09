"use client";

import { useState } from "react";
import { useI18n } from "@/i18n/client";
import { FileTool } from "@/components/tool/FileTool";
import { Choice, ColorField, Slider } from "@/components/tool/controls";
import type { ToolUiProps } from "@/components/tool/types";
import type { Platform } from "./run";

const copy = {
  tr: { platform: "Platform", both: "iOS + Android", ios: "Yalnız iOS", android: "Yalnız Android", bg: "Arka plan", padding: "İç boşluk", radius: "Android köşe yuvarlaklığı", none: "Yok", note: "iOS ikonları kare ve opak üretilir; köşeleri sistem kendisi yuvarlar. 1024 px'lik resim en iyi sonucu verir." },
  en: { platform: "Platform", both: "iOS + Android", ios: "iOS only", android: "Android only", bg: "Background", padding: "Padding", radius: "Android corner radius", none: "None", note: "iOS icons are made square and opaque; the system rounds the corners. A 1024 px source gives the best result." },
};

export default function AppIconGenerator({ toolId }: ToolUiProps) {
  const c = copy[useI18n().locale];
  const [platform, setPlatform] = useState<Platform>("both");
  const [background, setBackground] = useState("#ffffff");
  const [padding, setPadding] = useState(10);
  const [radius, setRadius] = useState(22);
  return (
    <FileTool
      toolId={toolId}
      options={{ platform, background, padding, radius }}
      controls={
        <>
          <Choice<Platform> label={c.platform} value={platform} onChange={setPlatform} options={(["both", "ios", "android"] as const).map((v) => ({ value: v, label: c[v] }))} />
          <ColorField label={c.bg} value={background} onChange={setBackground} />
          <Slider label={c.padding} value={padding} min={0} max={25} display={(v) => (v ? `%${v}` : c.none)} onChange={setPadding} />
          {platform !== "ios" && <Slider label={c.radius} value={radius} min={0} max={50} display={(v) => (v ? `%${v}` : c.none)} onChange={setRadius} />}
          <p className="text-graphite text-sm">{c.note}</p>
        </>
      }
    />
  );
}
