"use client";

import { useState } from "react";
import { useI18n } from "@/i18n/client";
import { FileTool } from "@/components/tool/FileTool";
import { Choice } from "@/components/tool/controls";
import type { ToolUiProps } from "@/components/tool/types";

const copy = {
  tr: { every: "Hangi kareler", all: "Hepsi", n: (n: number) => `Her ${n}. kare`, format: "Biçim" },
  en: { every: "Which frames", all: "All", n: (n: number) => `Every ${n}th frame`, format: "Format" },
};

export default function GifFrames({ toolId }: ToolUiProps) {
  const c = copy[useI18n().locale];
  const [every, setEvery] = useState(1);
  const [format, setFormat] = useState<"image/png" | "image/jpeg" | "image/webp">("image/png");
  return (
    <FileTool
      toolId={toolId}
      options={{ every, format }}
      controls={
        <>
          <Choice label={c.every} value={every} onChange={setEvery} options={[1, 2, 3, 5, 10].map((v) => ({ value: v, label: v === 1 ? c.all : c.n(v) }))} />
          <Choice label={c.format} value={format} onChange={setFormat} options={[{ value: "image/png", label: "PNG" }, { value: "image/jpeg", label: "JPG" }, { value: "image/webp", label: "WebP" }]} />
        </>
      }
    />
  );
}
