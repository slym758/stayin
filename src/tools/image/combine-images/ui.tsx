"use client";

import { useState } from "react";
import { useI18n } from "@/i18n/client";
import { FileTool } from "@/components/tool/FileTool";
import { Choice, ColorField, Slider, Toggle } from "@/components/tool/controls";
import type { ToolUiProps } from "@/components/tool/types";
import type { Align, Direction } from "../_lib/geometry";

const copy = {
  tr: { dir: "Yön", vertical: "Alt alta", horizontal: "Yan yana", gap: "Aralık", none: "Yok", bg: "Arka plan", transparent: "Saydam arka plan", match: "Kenarları eşitle", align: "Hizalama", start: "Baş", center: "Orta", end: "Son", order: "Sırayı listeden değiştirebilirsin." },
  en: { dir: "Direction", vertical: "Stacked", horizontal: "Side by side", gap: "Gap", none: "None", bg: "Background", transparent: "Transparent background", match: "Match edges", align: "Alignment", start: "Start", center: "Centre", end: "End", order: "Change the order from the list." },
};

export default function CombineImages({ toolId, initial = "vertical" }: ToolUiProps & { initial?: Direction }) {
  const c = copy[useI18n().locale];
  const [direction, setDirection] = useState<Direction>(initial);
  const [gap, setGap] = useState(0);
  const [background, setBackground] = useState("#ffffff");
  const [transparent, setTransparent] = useState(false);
  const [match, setMatch] = useState(true);
  const [align, setAlign] = useState<Align>("center");
  return (
    <FileTool
      toolId={toolId}
      reorder
      options={{ direction, gap, background: transparent ? "transparent" : background, match, align }}
      controls={
        <>
          <p className="text-graphite text-xs">{c.order}</p>
          <Choice<Direction> label={c.dir} value={direction} onChange={setDirection} options={(["vertical", "horizontal"] as const).map((v) => ({ value: v, label: c[v] }))} />
          <Toggle label={c.match} checked={match} onChange={setMatch} />
          {!match && <Choice<Align> label={c.align} value={align} onChange={setAlign} options={(["start", "center", "end"] as const).map((v) => ({ value: v, label: c[v] }))} />}
          <Slider label={c.gap} value={gap} min={0} max={120} display={(v) => (v ? `${v} px` : c.none)} onChange={setGap} />
          <Toggle label={c.transparent} checked={transparent} onChange={setTransparent} />
          {!transparent && <ColorField label={c.bg} value={background} onChange={setBackground} />}
        </>
      }
    />
  );
}
