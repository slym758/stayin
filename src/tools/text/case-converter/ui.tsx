"use client";

import { useCallback, useState } from "react";
import { useI18n } from "@/i18n/client";
import { TextTool } from "@/components/tool/TextTool";
import { Choice } from "@/components/tool/controls";
import type { ToolUiProps } from "@/components/tool/types";
import { convertCase, type CaseMode } from "./convert";

const copy = {
  tr: { mode: "Biçim", upper: "BÜYÜK", lower: "küçük", title: "Başlık Düzeni", sentence: "Cümle düzeni", sample: "istanbul'da ılık bir sabah. kahve hazır mı?" },
  en: { mode: "Style", upper: "UPPER", lower: "lower", title: "Title Case", sentence: "Sentence case", sample: "a warm morning in istanbul. is the coffee ready?" },
};

export default function CaseConverter({ toolId }: ToolUiProps) {
  const { locale } = useI18n();
  const c = copy[locale];
  const [mode, setMode] = useState<CaseMode>("upper");
  const transform = useCallback((t: string) => convertCase(t, mode, locale), [mode, locale]);
  const modes: { value: CaseMode; label: string }[] = [
    { value: "upper", label: c.upper }, { value: "lower", label: c.lower }, { value: "title", label: c.title }, { value: "sentence", label: c.sentence },
    { value: "camel", label: "camelCase" }, { value: "snake", label: "snake_case" }, { value: "kebab", label: "kebab-case" },
  ];
  return <TextTool toolId={toolId} mono={false} sample={c.sample} transform={transform} controls={<Choice label={c.mode} value={mode} onChange={setMode} options={modes} />} />;
}
