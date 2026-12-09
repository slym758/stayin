"use client";

import { useState } from "react";
import { useI18n } from "@/i18n/client";
import { FileTool } from "@/components/tool/FileTool";
import { Choice, TextField } from "@/components/tool/controls";
import type { ToolUiProps } from "@/components/tool/types";

const copy = {
  tr: { angle: "Döndür", pages: "Sayfalar", hint: "Boş: tüm sayfalar · Örnek: 1, 3-4" },
  en: { angle: "Rotate", pages: "Pages", hint: "Empty: all pages · Example: 1, 3-4" },
};

export default function RotatePdf({ toolId }: ToolUiProps) {
  const c = copy[useI18n().locale];
  const [angle, setAngle] = useState<90 | 180 | 270>(90);
  const [pages, setPages] = useState("");
  return (
    <FileTool
      toolId={toolId}
      options={{ angle, pages }}
      controls={
        <>
          <Choice label={c.angle} value={angle} onChange={setAngle} options={[{ value: 90, label: "90° ↻" }, { value: 180, label: "180°" }, { value: 270, label: "90° ↺" }]} />
          <TextField label={c.pages} hint={c.hint} mono placeholder="1, 3-4" value={pages} onChange={setPages} />
        </>
      }
    />
  );
}
