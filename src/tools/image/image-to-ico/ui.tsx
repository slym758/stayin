"use client";

import { useState } from "react";
import { useI18n } from "@/i18n/client";
import { FileTool } from "@/components/tool/FileTool";
import { Choice, Toggle } from "@/components/tool/controls";
import type { ToolUiProps } from "@/components/tool/types";

const copy = {
  tr: { sizes: "İçindeki boyutlar", fit: "Kare olmayan resim", contain: "Sığdır (kenar boşluklu)", cover: "Kırparak doldur", hint: "16, 32 ve 48 tarayıcı sekmesi ve Windows için yeterli; 256 masaüstü kısayolları içindir." },
  en: { sizes: "Sizes inside", fit: "Non-square image", contain: "Fit (with margins)", cover: "Fill by cropping", hint: "16, 32 and 48 are enough for browser tabs and Windows; 256 is for desktop shortcuts." },
};
const ALL = [16, 24, 32, 48, 64, 128, 256];

export default function ImageToIco({ toolId }: ToolUiProps) {
  const c = copy[useI18n().locale];
  const [sizes, setSizes] = useState([16, 32, 48, 256]);
  const [fit, setFit] = useState<"contain" | "cover">("contain");
  return (
    <FileTool
      toolId={toolId}
      options={{ sizes, fit }}
      controls={
        <>
          <fieldset>
            <legend className="mb-1 text-sm font-medium">{c.sizes}</legend>
            <div className="grid grid-cols-2">
              {ALL.map((s) => (
                <Toggle key={s} label={`${s}×${s}`} checked={sizes.includes(s)} onChange={(on) => setSizes((p) => (on ? [...p, s] : p.length > 1 ? p.filter((x) => x !== s) : p))} />
              ))}
            </div>
            <p className="text-graphite mt-1 text-xs">{c.hint}</p>
          </fieldset>
          <Choice label={c.fit} value={fit} onChange={setFit} options={[{ value: "contain", label: c.contain }, { value: "cover", label: c.cover }]} />
        </>
      }
    />
  );
}
