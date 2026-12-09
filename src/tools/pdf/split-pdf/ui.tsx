"use client";

import { useState } from "react";
import { useI18n } from "@/i18n/client";
import { FileTool } from "@/components/tool/FileTool";
import { TextField } from "@/components/tool/controls";
import type { ToolUiProps } from "@/components/tool/types";

const copy = {
  tr: { label: "Sayfa aralıkları", hint: "Örnek: 1-3, 5, 8-  · Boş: her sayfa ayrı dosya" },
  en: { label: "Page ranges", hint: "Example: 1-3, 5, 8-  · Empty: every page as its own file" },
};

export default function SplitPdf({ toolId }: ToolUiProps) {
  const c = copy[useI18n().locale];
  const [ranges, setRanges] = useState("");
  return <FileTool toolId={toolId} options={{ ranges }} controls={<TextField label={c.label} hint={c.hint} placeholder="1-3, 5" mono value={ranges} onChange={setRanges} />} />;
}
