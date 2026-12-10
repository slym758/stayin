"use client";

import { useState } from "react";
import { RotateCcw, RotateCw } from "lucide-react";
import { useI18n } from "@/i18n/client";
import { FileTool } from "@/components/tool/FileTool";
import { Choice, Slider, Toggle } from "@/components/tool/controls";
import { Button } from "@/components/ui/Button";
import type { ToolUiProps } from "@/components/tool/types";
import { CropBox } from "../_lib/CropBox";
import { LOOKS } from "../_lib/effects";
import { initialRect, parseRatio, type Rect } from "../_lib/geometry";
import { EDIT_DEFAULTS, type EditOptions } from "./run";

type Tab = "adjust" | "looks" | "crop";
const copy = {
  tr: {
    tab: "Bölüm", adjust: "Ayarlar", looks: "Filtreler", crop: "Kırp ve döndür", reset: "Bütün ayarları sıfırla",
    brightness: "Parlaklık", contrast: "Kontrast", saturation: "Doygunluk", warmth: "Sıcaklık", tint: "Renk tonu", fade: "Soluklaştır", sharpen: "Netlik", vignette: "Vinyet",
    none: "Yok", intensity: "Filtre yoğunluğu", ratio: "Kırpma oranı", free: "Serbest", original: "Tamamı", rotate: "Döndür", left: "Sola", right: "Sağa", flipH: "Yatay aynala", flipV: "Dikey aynala", box: "Kırpma kutusu",
  },
  en: {
    tab: "Section", adjust: "Adjust", looks: "Filters", crop: "Crop & rotate", reset: "Reset all edits",
    brightness: "Brightness", contrast: "Contrast", saturation: "Saturation", warmth: "Warmth", tint: "Tint", fade: "Fade", sharpen: "Sharpen", vignette: "Vignette",
    none: "None", intensity: "Filter intensity", ratio: "Crop ratio", free: "Free", original: "Whole image", rotate: "Rotate", left: "Left", right: "Right", flipH: "Flip horizontal", flipV: "Flip vertical", box: "Crop box",
  },
};
const SLIDERS = ["brightness", "contrast", "saturation", "warmth", "tint", "fade", "sharpen", "vignette"] as const;

export default function PhotoEditor({ toolId }: ToolUiProps) {
  const { locale } = useI18n();
  const c = copy[locale];
  const [tab, setTab] = useState<Tab>("adjust");
  const [o, setO] = useState<EditOptions>(EDIT_DEFAULTS);
  const [ratio, setRatio] = useState("whole");
  const [nat, setNat] = useState({ width: 1, height: 1 });
  const set = <K extends keyof EditOptions>(k: K) => (v: EditOptions[K]) => setO((p) => ({ ...p, [k]: v }));
  const aspect = (r: string) => {
    const v = parseRatio(r);
    return v ? (v * nat.height) / nat.width : null;
  };
  const pickRatio = (r: string) => {
    setRatio(r);
    set("crop")(r === "whole" ? EDIT_DEFAULTS.crop : initialRect(aspect(r)));
  };
  const round = (r: Rect) => ({ x: +r.x.toFixed(4), y: +r.y.toFixed(4), w: +r.w.toFixed(4), h: +r.h.toFixed(4) });

  return (
    <FileTool
      toolId={toolId}
      options={{ ...o, crop: round(o.crop) }}
      stage={(files) =>
        tab === "crop" ? <CropBox file={files[0]} rect={o.crop} onChange={set("crop")} aspect={aspect(ratio)} onNatural={setNat} label={c.box} /> : null
      }
      controls={
        <>
          <Choice<Tab> label={c.tab} value={tab} onChange={setTab} options={(["adjust", "looks", "crop"] as const).map((v) => ({ value: v, label: c[v] }))} />
          {tab === "adjust" &&
            SLIDERS.map((k) => (
              <Slider key={k} label={c[k]} value={o[k]} min={k === "fade" || k === "sharpen" || k === "vignette" ? 0 : -100} max={100} onChange={set(k)} />
            ))}
          {tab === "looks" && (
            <>
              <Choice<string> label={c.looks} value={o.look} onChange={set("look")} options={[{ value: "none", label: c.none }, ...Object.entries(LOOKS).map(([value, l]) => ({ value, label: l.name[locale] }))]} />
              {o.look !== "none" && <Slider label={c.intensity} value={o.lookAmount} min={0} max={100} display={(v) => `%${v}`} onChange={set("lookAmount")} />}
            </>
          )}
          {tab === "crop" && (
            <>
              <Choice<string> label={c.ratio} value={ratio} onChange={pickRatio} options={["whole", "free", "1:1", "4:5", "3:2", "16:9", "9:16"].map((r) => ({ value: r, label: r === "whole" ? c.original : r === "free" ? c.free : r }))} />
              <fieldset>
                <legend className="mb-1 text-sm font-medium">{c.rotate}</legend>
                <div className="grid grid-cols-2 gap-2">
                  <Button onClick={() => set("angle")(((o.angle + 270) % 360) as EditOptions["angle"])}><RotateCcw size={16} aria-hidden="true" />{c.left}</Button>
                  <Button onClick={() => set("angle")(((o.angle + 90) % 360) as EditOptions["angle"])}><RotateCw size={16} aria-hidden="true" />{c.right}</Button>
                </div>
              </fieldset>
              <Toggle label={c.flipH} checked={o.flipH} onChange={set("flipH")} />
              <Toggle label={c.flipV} checked={o.flipV} onChange={set("flipV")} />
            </>
          )}
          <Button
            className="w-full"
            onClick={() => {
              setO(EDIT_DEFAULTS);
              setRatio("whole");
            }}
          >
            {c.reset}
          </Button>
        </>
      }
    />
  );
}
