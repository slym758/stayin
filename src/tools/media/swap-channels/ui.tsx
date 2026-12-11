"use client";

import { useI18n } from "@/i18n/client";
import { FileTool } from "@/components/tool/FileTool";
import type { ToolUiProps } from "@/components/tool/types";

export default function Ui({ toolId }: ToolUiProps) {
  const tr = useI18n().locale === "tr";
  return <FileTool toolId={toolId} options={{}} controls={<p className="text-graphite text-sm">{tr ? "Sol ve sağ kanal yer değiştirir. Tek kanallı (mono) dosyalar olduğu gibi kalır." : "Left and right swap places. Mono files are left as they are."}</p>} />;
}
