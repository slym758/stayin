"use client";

import { useCallback, useState } from "react";
import { useI18n } from "@/i18n/client";
import { TextTool } from "@/components/tool/TextTool";
import { Choice, Toggle } from "@/components/tool/controls";
import type { ToolUiProps } from "@/components/tool/types";
import { processLines, type LineOptions } from "./lines";

const copy = {
  tr: { sort: "Sırala", none: "Olduğu gibi", az: "A → Z", za: "Z → A", length: "Uzunluk", reverse: "Ters çevir", shuffle: "Karıştır", trim: "Baş/son boşlukları sil", dropEmpty: "Boş satırları sil", dedupe: "Tekrarları sil", ignoreCase: "Büyük/küçük harfi yok say", sample: "elma\nKiraz\nçilek\nelma\n\narmut\nkiraz" },
  en: { sort: "Sort", none: "As is", az: "A → Z", za: "Z → A", length: "Length", reverse: "Reverse", shuffle: "Shuffle", trim: "Trim spaces", dropEmpty: "Remove empty lines", dedupe: "Remove duplicates", ignoreCase: "Ignore case", sample: "apple\nCherry\nbanana\napple\n\npear\ncherry" },
};

export default function LineTools({ toolId }: ToolUiProps) {
  const { locale } = useI18n();
  const c = copy[locale];
  const [o, setO] = useState<LineOptions>({ trim: true, dropEmpty: true, dedupe: true, ignoreCase: false, sort: "az" });
  const set = <K extends keyof LineOptions>(k: K) => (v: LineOptions[K]) => setO((p) => ({ ...p, [k]: v }));
  const transform = useCallback((t: string) => processLines(t, o, locale), [o, locale]);
  return (
    <TextTool
      toolId={toolId}
      sample={c.sample}
      transform={transform}
      controls={
        <>
          <Choice label={c.sort} value={o.sort} onChange={set("sort")} options={(["none", "az", "za", "length", "reverse", "shuffle"] as const).map((v) => ({ value: v, label: c[v] }))} />
          <div className="flex flex-wrap gap-x-4">
            {(["trim", "dropEmpty", "dedupe", "ignoreCase"] as const).map((k) => <Toggle key={k} label={c[k]} checked={o[k]} onChange={set(k)} />)}
          </div>
        </>
      }
    />
  );
}
