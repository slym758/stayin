"use client";

import { useCallback, useState } from "react";
import { useI18n } from "@/i18n/client";
import { TextTool } from "@/components/tool/TextTool";
import { Choice } from "@/components/tool/controls";
import type { ToolUiProps } from "@/components/tool/types";
import { BRAILLE_BLANK, keepLineBreaks } from "../_lib/social";

const copy = {
  tr: { filler: "Boş satıra konacak karakter", braille: "Görünmez boşluk (önerilen)", dot: "Nokta", sample: "Yeni sezon geldi ☀️\n\nBu hafta sonu mağazada:\n\n  • %20 indirim\n  • ücretsiz kargo\n\n\nGörüşmek üzere!", in: "Açıklamanı yaz", out: "Instagram'a yapıştır" },
  en: { filler: "Character for blank lines", braille: "Invisible blank (recommended)", dot: "Dot", sample: "The new season is here ☀️\n\nThis weekend in store:\n\n  • 20% off\n  • free shipping\n\n\nSee you there!", in: "Write your caption", out: "Paste into Instagram" },
};

export default function LineBreakFormatter({ toolId }: ToolUiProps) {
  const c = copy[useI18n().locale];
  const [filler, setFiller] = useState(BRAILLE_BLANK);
  const transform = useCallback((t: string) => keepLineBreaks(t, filler), [filler]);
  return <TextTool toolId={toolId} mono={false} sample={c.sample} inputLabel={c.in} outputLabel={c.out} transform={transform} controls={<Choice label={c.filler} value={filler} onChange={setFiller} options={[{ value: BRAILLE_BLANK, label: c.braille }, { value: ".", label: c.dot }]} />} />;
}
