"use client";

import { useState } from "react";
import { useI18n } from "@/i18n/client";
import { FileTool } from "@/components/tool/FileTool";
import { Choice } from "@/components/tool/controls";
import type { ToolUiProps } from "@/components/tool/types";
import { PRESETS, type Preset } from "./run";

const copy = {
  tr: { preset: "Ölçü", mode: "Yerleşim", cover: "Kırp (doldur)", contain: "Sığdır (kesme)", bg: "Boşluk", blur: "Bulanık foto", white: "Beyaz", black: "Siyah", custom: "Renk", stories: "Hikâye / Reels / TikTok 9:16", thumb: "YouTube küçük resim", xh: "X kapak", li: "LinkedIn kapak" },
  en: { preset: "Size", mode: "Layout", cover: "Crop (fill)", contain: "Fit (no crop)", bg: "Background", blur: "Blurred photo", white: "White", black: "Black", custom: "Color", stories: "Story / Reels / TikTok 9:16", thumb: "YouTube thumbnail", xh: "X header", li: "LinkedIn cover" },
};

export default function SocialImage({ toolId }: ToolUiProps) {
  const c = copy[useI18n().locale];
  const [preset, setPreset] = useState<Preset>("ig-portrait");
  const [mode, setMode] = useState<"cover" | "contain">("contain");
  const [background, setBackground] = useState("blur");
  const label = (k: Preset) => ({ story: c.stories, "youtube-thumb": c.thumb, "x-header": c.xh, "linkedin-cover": c.li } as Partial<Record<Preset, string>>)[k] ?? PRESETS[k].label;
  return (
    <FileTool
      toolId={toolId}
      options={{ preset, mode, background }}
      controls={
        <>
          <Choice label={c.preset} value={preset} onChange={setPreset} options={(Object.keys(PRESETS) as Preset[]).map((k) => ({ value: k, label: `${label(k)} · ${PRESETS[k].w}×${PRESETS[k].h}` }))} />
          <Choice label={c.mode} value={mode} onChange={setMode} options={[{ value: "contain", label: c.contain }, { value: "cover", label: c.cover }]} />
          {mode === "contain" && (
            <div className="flex items-end gap-3">
              <Choice label={c.bg} value={background.startsWith("#") && !["#ffffff", "#000000"].includes(background) ? "custom" : background} onChange={(v) => setBackground(v === "custom" ? "#ff5b1f" : v)} options={[{ value: "blur", label: c.blur }, { value: "#ffffff", label: c.white }, { value: "#000000", label: c.black }, { value: "custom", label: c.custom }]} />
              {background.startsWith("#") && <input type="color" aria-label={c.custom} value={background} onChange={(e) => setBackground(e.currentTarget.value)} className="border-ink size-9 rounded-[10px] border-[1.5px]" />}
            </div>
          )}
        </>
      }
    />
  );
}
