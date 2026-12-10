"use client";

import { useState } from "react";
import { useI18n } from "@/i18n/client";
import { FileTool } from "@/components/tool/FileTool";
import { Choice, ColorField, Slider, Toggle } from "@/components/tool/controls";
import type { ToolUiProps } from "@/components/tool/types";
import type { GifOptions } from "./run";

const copy = {
  tr: { order: "Kare sırasını listeden değiştir.", size: "En uzun kenar", delay: "Kare süresi", loop: "Tekrar", forever: "Sonsuz", once: "Bir kez", fit: "Farklı boyutlu kareler", contain: "Sığdır", cover: "Kırparak doldur", bg: "Arka plan", transparent: "Saydam arka plan", colors: "Renk sayısı", bounce: "İleri-geri oynat (bumerang)" },
  en: { order: "Reorder frames from the list.", size: "Longest side", delay: "Frame duration", loop: "Loop", forever: "Forever", once: "Once", fit: "Frames of other sizes", contain: "Fit", cover: "Fill by cropping", bg: "Background", transparent: "Transparent background", colors: "Colours", bounce: "Play back and forth (boomerang)" },
};

export default function GifMaker({ toolId }: ToolUiProps) {
  const c = copy[useI18n().locale];
  const [o, setO] = useState<GifOptions>({ size: 480, delay: 500, loop: "forever", fit: "contain", background: "#ffffff", colors: 256, bounce: false });
  const set = <K extends keyof GifOptions>(k: K) => (v: GifOptions[K]) => setO((p) => ({ ...p, [k]: v }));
  const transparent = o.background === "transparent";
  return (
    <FileTool
      toolId={toolId}
      reorder
      options={{ ...o }}
      controls={
        <>
          <p className="text-graphite text-xs">{c.order}</p>
          <Slider label={c.delay} value={o.delay} min={20} max={3000} step={10} display={(v) => `${(v / 1000).toFixed(2)} s`} onChange={set("delay")} />
          <Choice label={c.size} value={o.size} onChange={set("size")} options={[240, 360, 480, 640, 800, 1080].map((v) => ({ value: v, label: `${v} px` }))} />
          <Choice label={c.loop} value={o.loop} onChange={set("loop")} options={[{ value: "forever", label: c.forever }, { value: "once", label: c.once }]} />
          <Toggle label={c.bounce} checked={o.bounce} onChange={set("bounce")} />
          <Choice label={c.fit} value={o.fit} onChange={set("fit")} options={[{ value: "contain", label: c.contain }, { value: "cover", label: c.cover }]} />
          <Toggle label={c.transparent} checked={transparent} onChange={(v) => set("background")(v ? "transparent" : "#ffffff")} />
          {!transparent && <ColorField label={c.bg} value={o.background} onChange={set("background")} />}
          <Choice label={c.colors} value={o.colors} onChange={set("colors")} options={[256, 128, 64, 32].map((v) => ({ value: v, label: String(v) }))} />
        </>
      }
    />
  );
}
