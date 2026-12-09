"use client";

import { useState } from "react";
import { useI18n } from "@/i18n/client";
import { FileTool } from "@/components/tool/FileTool";
import { Choice } from "@/components/tool/controls";
import type { ToolUiProps } from "@/components/tool/types";

const copy = {
  tr: { dir: "Yön", h: "Yatay (ayna)", v: "Dikey (baş aşağı)", both: "İkisi birden" },
  en: { dir: "Direction", h: "Horizontal (mirror)", v: "Vertical (upside down)", both: "Both" },
};

export default function FlipImage({ toolId }: ToolUiProps) {
  const c = copy[useI18n().locale];
  const [dir, setDir] = useState<"h" | "v" | "both">("h");
  return (
    <FileTool
      toolId={toolId}
      options={{ angle: 0, flipH: dir !== "v", flipV: dir !== "h" }}
      controls={<Choice label={c.dir} value={dir} onChange={setDir} options={[{ value: "h", label: c.h }, { value: "v", label: c.v }, { value: "both", label: c.both }]} />}
    />
  );
}
