"use client";

import { useState } from "react";
import { useI18n } from "@/i18n/client";
import { FileTool } from "@/components/tool/FileTool";
import { ColorField, Slider, TextField, Toggle } from "@/components/tool/controls";
import type { ToolUiProps } from "@/components/tool/types";

const copy = {
  tr: { name: "Site adı", transparent: "Saydam arka plan", bg: "Arka plan rengi", bgHint: "Apple ikonu saydamlığı desteklemez; orada bu renk kullanılır.", padding: "İç boşluk", radius: "Köşe yuvarlaklığı", none: "Yok", note: "Paketin içinde favicon.ico, PNG'ler, site.webmanifest ve <head>'e yapıştıracağın HTML satırları var." },
  en: { name: "Site name", transparent: "Transparent background", bg: "Background colour", bgHint: "Apple's icon has no transparency; this colour is used there.", padding: "Padding", radius: "Corner radius", none: "None", note: "The pack has favicon.ico, PNGs, site.webmanifest and the HTML lines to paste into your <head>." },
};

export default function FaviconGenerator({ toolId }: ToolUiProps) {
  const c = copy[useI18n().locale];
  const [name, setName] = useState("");
  const [transparent, setTransparent] = useState(true);
  const [background, setBackground] = useState("#ffffff");
  const [padding, setPadding] = useState(0);
  const [radius, setRadius] = useState(0);
  return (
    <FileTool
      toolId={toolId}
      options={{ name, transparent, background, padding, radius }}
      controls={
        <>
          <TextField label={c.name} value={name} placeholder="Stayin" onChange={setName} />
          <Toggle label={c.transparent} checked={transparent} onChange={setTransparent} />
          <div>
            <ColorField label={c.bg} value={background} onChange={setBackground} />
            <p className="text-graphite mt-1 text-xs">{c.bgHint}</p>
          </div>
          <Slider label={c.padding} value={padding} min={0} max={25} display={(v) => (v ? `%${v}` : c.none)} onChange={setPadding} />
          {!transparent && <Slider label={c.radius} value={radius} min={0} max={50} display={(v) => (v ? `%${v}` : c.none)} onChange={setRadius} />}
          <p className="text-graphite text-sm">{c.note}</p>
        </>
      }
    />
  );
}
