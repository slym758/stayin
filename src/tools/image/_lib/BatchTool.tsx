"use client";

import { useState } from "react";
import { useI18n } from "@/i18n/client";
import { FileTool } from "@/components/tool/FileTool";
import { Choice, Slider, TextField } from "@/components/tool/controls";
import type { OutputFormat } from "./canvas";
import type { BatchOptions } from "./convert";

const copy = {
  tr: { size: "En uzun kenar", original: "Orijinal", format: "Biçim", keep: "Aynı kalsın", quality: "Kalite", suffix: "Dosya adına ek", hint: "Örnek: -web → kedi-web.webp" },
  en: { size: "Longest side", original: "Original", format: "Format", keep: "Keep", quality: "Quality", suffix: "Name suffix", hint: "Example: -web → cat-web.webp" },
};

/** Resize + convert + compress controls, shared by the batch processor and the optimizer. */
export function BatchTool({ toolId, initial, simple }: { toolId: string; initial: BatchOptions; simple?: boolean }) {
  const c = copy[useI18n().locale];
  const [o, setO] = useState(initial);
  const set = <K extends keyof BatchOptions>(k: K) => (v: BatchOptions[K]) => setO((p) => ({ ...p, [k]: v }));
  return (
    <FileTool
      toolId={toolId}
      compareSizes
      options={{ ...o }}
      controls={
        <>
          <Choice label={c.size} value={o.maxSide} onChange={set("maxSide")} options={[1080, 1280, 1920, 2560, 0].map((v) => ({ value: v, label: v ? `${v} px` : c.original }))} />
          {!simple && (
            <Choice<OutputFormat>
              label={c.format}
              value={o.format}
              onChange={set("format")}
              options={[{ value: "keep", label: c.keep }, { value: "image/webp", label: "WebP" }, { value: "image/jpeg", label: "JPG" }, { value: "image/png", label: "PNG" }]}
            />
          )}
          {o.format !== "image/png" && <Slider label={c.quality} value={Math.round(o.quality * 100)} min={30} max={100} display={(v) => `%${v}`} onChange={(v) => set("quality")(v / 100)} />}
          {!simple && <TextField label={c.suffix} hint={c.hint} mono value={o.suffix} onChange={set("suffix")} />}
        </>
      }
    />
  );
}
