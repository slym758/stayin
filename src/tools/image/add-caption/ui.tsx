"use client";

import { useState } from "react";
import { useI18n } from "@/i18n/client";
import { FileTool } from "@/components/tool/FileTool";
import { Choice, ColorField, Slider } from "@/components/tool/controls";
import type { ToolUiProps } from "@/components/tool/types";
import { FontChoice, TextArea } from "../_lib/TextControls";
import type { FontKey } from "../_lib/text";

const copy = {
  tr: { caption: "Altyazı", place: "Yer", top: "Üstte", bottom: "Altta", size: "Yazı boyutu", color: "Yazı rengi", band: "Şerit rengi", align: "Hizalama", left: "Sol", center: "Orta", right: "Sağ", sample: "Kapadokya, Ekim 2026" },
  en: { caption: "Caption", place: "Place", top: "Above", bottom: "Below", size: "Text size", color: "Text colour", band: "Band colour", align: "Alignment", left: "Left", center: "Centre", right: "Right", sample: "Cappadocia, October 2026" },
};

export default function AddCaption({ toolId }: ToolUiProps) {
  const c = copy[useI18n().locale];
  const [text, setText] = useState(c.sample);
  const [place, setPlace] = useState<"top" | "bottom">("bottom");
  const [size, setSize] = useState(4);
  const [font, setFont] = useState<FontKey>("sans");
  const [color, setColor] = useState("#1a1915");
  const [band, setBand] = useState("#ffffff");
  const [align, setAlign] = useState<"left" | "center" | "right">("center");
  return (
    <FileTool
      toolId={toolId}
      options={{ text, place, size, font, color, band, align }}
      controls={
        <>
          <TextArea label={c.caption} value={text} onChange={setText} />
          <Choice label={c.place} value={place} onChange={setPlace} options={[{ value: "bottom", label: c.bottom }, { value: "top", label: c.top }]} />
          <Choice label={c.align} value={align} onChange={setAlign} options={(["left", "center", "right"] as const).map((v) => ({ value: v, label: c[v] }))} />
          <Slider label={c.size} value={size} min={1.5} max={10} step={0.5} display={(v) => `%${v}`} onChange={setSize} />
          <FontChoice value={font} onChange={setFont} />
          <ColorField label={c.color} value={color} onChange={setColor} />
          <ColorField label={c.band} value={band} onChange={setBand} />
        </>
      }
    />
  );
}
