"use client";

import { useState } from "react";
import { useI18n } from "@/i18n/client";
import { FileTool } from "@/components/tool/FileTool";
import { Choice } from "@/components/tool/controls";
import type { ToolUiProps } from "@/components/tool/types";
import mod, { type PageSize } from "./run";

const copy = { tr: { size: "Sayfa boyutu", fit: "Resme uy", a4: "A4" }, en: { size: "Page size", fit: "Match image", a4: "A4" } };

export default function ImagesToPdf({ toolId }: ToolUiProps) {
  const c = copy[useI18n().locale];
  const [size, setSize] = useState<PageSize>(mod.defaults.size);
  return <FileTool toolId={toolId} options={{ size }} reorder controls={<Choice label={c.size} value={size} onChange={setSize} options={[{ value: "fit", label: c.fit }, { value: "a4", label: c.a4 }]} />} />;
}
