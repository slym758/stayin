"use client";

import { useI18n } from "@/i18n/client";
import { FileTool } from "@/components/tool/FileTool";
import type { ToolUiProps } from "@/components/tool/types";

const copy = {
  tr: "Konum, kamera modeli, çekim tarihi ve diğer gizli bilgiler silinir. Resmin görünüşü değişmez.",
  en: "Location, camera model, capture date and other hidden data are removed. The picture looks the same.",
};

export default function RemoveMetadata({ toolId }: ToolUiProps) {
  return <FileTool toolId={toolId} options={{}} controls={<p className="text-graphite text-sm">{copy[useI18n().locale]}</p>} />;
}
