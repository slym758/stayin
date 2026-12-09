"use client";

import { useState } from "react";
import { useI18n } from "@/i18n/client";
import { FileTool } from "@/components/tool/FileTool";
import { Slider } from "@/components/tool/controls";
import type { ToolUiProps } from "@/components/tool/types";
import { AnchorPicker, FontChoice, StyleControls, TextArea } from "../_lib/TextControls";
import type { Anchor9, FontKey, TextEffect } from "../_lib/text";

const copy = { tr: { size: "Boyut", sample: "Buraya yaz" }, en: { size: "Size", sample: "Type here" } };

export default function AddText({ toolId }: ToolUiProps) {
  const c = copy[useI18n().locale];
  const [text, setText] = useState(c.sample);
  const [anchor, setAnchor] = useState<Anchor9>("bc");
  const [size, setSize] = useState(6);
  const [font, setFont] = useState<FontKey>("sans");
  const [color, setColor] = useState("#ffffff");
  const [bold, setBold] = useState(true);
  const [effect, setEffect] = useState<TextEffect>("shadow");
  const [accent, setAccent] = useState("#000000");
  return (
    <FileTool
      toolId={toolId}
      options={{ text, anchor, size, font, color, bold, effect, accent }}
      controls={
        <>
          <TextArea value={text} onChange={setText} />
          <AnchorPicker value={anchor} onChange={setAnchor} />
          <Slider label={c.size} value={size} min={1} max={20} step={0.5} display={(v) => `%${v}`} onChange={setSize} />
          <FontChoice value={font} onChange={setFont} />
          <StyleControls color={color} onColor={setColor} bold={bold} onBold={setBold} effect={effect} onEffect={setEffect} accent={accent} onAccent={setAccent} />
        </>
      }
    />
  );
}
