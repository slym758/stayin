"use client";

import { useState } from "react";
import { useI18n } from "@/i18n/client";
import { FileTool } from "@/components/tool/FileTool";
import { ColorField, Slider, Toggle } from "@/components/tool/controls";
import type { ToolUiProps } from "@/components/tool/types";
import type { KeyOptions } from "./run";

const copy = {
  tr: { auto: "Arka plan rengini otomatik bul", color: "Silinecek renk", tolerance: "Tolerans", feather: "Kenar yumuşaklığı", contiguous: "Yalnızca kenara bağlı alanı sil", contiguousHint: "Açıkken konunun içindeki aynı renk (ör. beyaz gömlek) korunur.", trim: "Boş kenarları kırp", note: "Düz renkli zeminlerde (ürün fotoğrafı, logo, ekran görüntüsü) en iyi sonucu verir. Sonuç saydam PNG'dir." },
  en: { auto: "Detect the background colour", color: "Colour to remove", tolerance: "Tolerance", feather: "Edge softness", contiguous: "Only remove area touching the edges", contiguousHint: "When on, the same colour inside the subject (a white shirt) is kept.", trim: "Trim empty edges", note: "Works best on plain backgrounds (product shots, logos, screenshots). The result is a transparent PNG." },
};

export default function RemoveBackgroundColor({ toolId, initial }: ToolUiProps & { initial?: Partial<KeyOptions> }) {
  const c = copy[useI18n().locale];
  const [o, setO] = useState<KeyOptions>({ color: "auto", tolerance: 12, feather: 6, contiguous: true, trim: false, ...initial });
  const set = <K extends keyof KeyOptions>(k: K) => (v: KeyOptions[K]) => setO((p) => ({ ...p, [k]: v }));
  const auto = o.color === "auto";
  return (
    <FileTool
      toolId={toolId}
      options={{ ...o }}
      controls={
        <>
          <Toggle label={c.auto} checked={auto} onChange={(v) => set("color")(v ? "auto" : "#ffffff")} />
          {!auto && <ColorField label={c.color} value={o.color} onChange={set("color")} />}
          <Slider label={c.tolerance} value={o.tolerance} min={0} max={60} display={(v) => `%${v}`} onChange={set("tolerance")} />
          <Slider label={c.feather} value={o.feather} min={0} max={30} display={(v) => `%${v}`} onChange={set("feather")} />
          <div>
            <Toggle label={c.contiguous} checked={o.contiguous} onChange={set("contiguous")} />
            <p className="text-graphite text-xs">{c.contiguousHint}</p>
          </div>
          <Toggle label={c.trim} checked={o.trim} onChange={set("trim")} />
          <p className="text-graphite text-sm">{c.note}</p>
        </>
      }
    />
  );
}
