"use client";

import { useState } from "react";
import { useI18n } from "@/i18n/client";
import { FileTool } from "@/components/tool/FileTool";
import { Choice } from "@/components/tool/controls";
import type { ToolUiProps } from "@/components/tool/types";
import type { Anchor } from "../_lib/geometry";

const copy = {
  tr: {
    ratio: "Oran", anchor: "Hangi kısım kalsın", center: "Orta", top: "Üst", bottom: "Alt", left: "Sol", right: "Sağ",
    names: { "1:1": "1:1 kare", "4:5": "4:5 Instagram", "9:16": "9:16 hikâye", "16:9": "16:9 video", "3:2": "3:2 fotoğraf", "4:3": "4:3", "2:3": "2:3 poster", "3:1": "3:1 kapak" },
  },
  en: {
    ratio: "Ratio", anchor: "Which part stays", center: "Centre", top: "Top", bottom: "Bottom", left: "Left", right: "Right",
    names: { "1:1": "1:1 square", "4:5": "4:5 Instagram", "9:16": "9:16 story", "16:9": "16:9 video", "3:2": "3:2 photo", "4:3": "4:3", "2:3": "2:3 poster", "3:1": "3:1 cover" },
  },
};

export default function CropToRatio({ toolId }: ToolUiProps) {
  const c = copy[useI18n().locale];
  const [ratio, setRatio] = useState("1:1");
  const [anchor, setAnchor] = useState<Anchor>("center");
  return (
    <FileTool
      toolId={toolId}
      options={{ ratio, anchor }}
      controls={
        <>
          <Choice label={c.ratio} value={ratio} onChange={setRatio} options={Object.entries(c.names).map(([value, label]) => ({ value, label }))} />
          <Choice<Anchor> label={c.anchor} value={anchor} onChange={setAnchor} options={(["center", "top", "bottom", "left", "right"] as const).map((v) => ({ value: v, label: c[v] }))} />
        </>
      }
    />
  );
}
