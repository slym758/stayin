"use client";

import { useState } from "react";
import { useI18n } from "@/i18n/client";
import { FileTool } from "@/components/tool/FileTool";
import { ColorField, Slider, TextField, Toggle } from "@/components/tool/controls";
import type { ToolUiProps } from "@/components/tool/types";
import { AnchorPicker, FontChoice } from "../_lib/TextControls";
import type { Anchor9, FontKey } from "../_lib/text";

const copy = {
  tr: { text: "Filigran yazısı", tile: "Bütün resme döşe", size: "Boyut", opacity: "Opaklık", color: "Renk", angle: "Açı" },
  en: { text: "Watermark text", tile: "Tile across the image", size: "Size", opacity: "Opacity", color: "Colour", angle: "Angle" },
};

export default function ImageWatermark({ toolId }: ToolUiProps) {
  const c = copy[useI18n().locale];
  const [text, setText] = useState("© Stayin");
  const [anchor, setAnchor] = useState<Anchor9>("br");
  const [tile, setTile] = useState(false);
  const [size, setSize] = useState(4);
  const [opacity, setOpacity] = useState(60);
  const [color, setColor] = useState("#ffffff");
  const [font, setFont] = useState<FontKey>("sans");
  const [angle, setAngle] = useState(-30);
  return (
    <FileTool
      toolId={toolId}
      options={{ text, place: tile ? "tile" : anchor, size, opacity: opacity / 100, color, font, angle }}
      controls={
        <>
          <TextField label={c.text} value={text} onChange={setText} />
          <Toggle label={c.tile} checked={tile} onChange={setTile} />
          {tile ? <Slider label={c.angle} value={angle} min={-90} max={90} display={(v) => `${v}°`} onChange={setAngle} /> : <AnchorPicker value={anchor} onChange={setAnchor} />}
          <Slider label={c.size} value={size} min={1} max={15} step={0.5} display={(v) => `%${v}`} onChange={setSize} />
          <Slider label={c.opacity} value={opacity} min={5} max={100} display={(v) => `%${v}`} onChange={setOpacity} />
          <ColorField label={c.color} value={color} onChange={setColor} />
          <FontChoice value={font} onChange={setFont} />
        </>
      }
    />
  );
}
