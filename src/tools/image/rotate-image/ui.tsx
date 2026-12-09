"use client";

import { useState } from "react";
import { useI18n } from "@/i18n/client";
import { FileTool } from "@/components/tool/FileTool";
import { Choice } from "@/components/tool/controls";
import type { ToolUiProps } from "@/components/tool/types";
import mod, { type Angle } from "./run";

const copy = {
  tr: { angle: "Döndür", flip: "Aynala", none: "Yok", h: "Yatay", v: "Dikey", both: "İkisi de" },
  en: { angle: "Rotate", flip: "Mirror", none: "None", h: "Horizontal", v: "Vertical", both: "Both" },
};

export default function RotateImage({ toolId }: ToolUiProps) {
  const c = copy[useI18n().locale];
  const [angle, setAngle] = useState<Angle>(mod.defaults.angle);
  const [flip, setFlip] = useState<"none" | "h" | "v" | "both">("none");
  return (
    <FileTool
      toolId={toolId}
      options={{ angle, flipH: flip === "h" || flip === "both", flipV: flip === "v" || flip === "both" }}
      controls={
        <>
          <Choice label={c.angle} value={angle} onChange={setAngle} options={[{ value: 0, label: "0°" }, { value: 90, label: "90° ↻" }, { value: 180, label: "180°" }, { value: 270, label: "90° ↺" }]} />
          <Choice label={c.flip} value={flip} onChange={setFlip} options={(["none", "h", "v", "both"] as const).map((v) => ({ value: v, label: c[v] }))} />
        </>
      }
    />
  );
}
