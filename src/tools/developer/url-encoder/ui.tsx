"use client";

import { useCallback, useState } from "react";
import { useI18n } from "@/i18n/client";
import { TextTool } from "@/components/tool/TextTool";
import { Choice } from "@/components/tool/controls";
import type { ToolUiProps } from "@/components/tool/types";
import { urlCode, type UrlMode } from "./run";

const copy = {
  tr: { mode: "İşlem", decode: "Çöz", encode: "Kodla (bileşen)", "encode-url": "Kodla (tam URL)", invalid: "Bozuk % kodu var", sample: "https://ornek.com/ara?q=%C3%A7ay%20bah%C3%A7esi&s=1" },
  en: { mode: "Action", decode: "Decode", encode: "Encode (component)", "encode-url": "Encode (full URL)", invalid: "Contains a broken % code", sample: "https://example.com/search?q=tea%20garden%20%C3%A7ay&p=1" },
};

export default function UrlEncoder({ toolId }: ToolUiProps) {
  const c = copy[useI18n().locale];
  const [mode, setMode] = useState<UrlMode>("decode");
  const transform = useCallback(
    (t: string) => {
      try {
        return urlCode(t, mode);
      } catch {
        throw new Error(c.invalid);
      }
    },
    [mode, c.invalid],
  );
  return <TextTool toolId={toolId} sample={c.sample} transform={transform} controls={<Choice label={c.mode} value={mode} onChange={setMode} options={(["decode", "encode", "encode-url"] as const).map((v) => ({ value: v, label: c[v] }))} />} />;
}
