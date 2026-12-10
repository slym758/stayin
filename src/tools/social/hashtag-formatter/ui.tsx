"use client";

import { useCallback, useState } from "react";
import { useI18n } from "@/i18n/client";
import { TextTool } from "@/components/tool/TextTool";
import { Choice, Slider, Toggle } from "@/components/tool/controls";
import type { ToolUiProps } from "@/components/tool/types";
import { formatHashtags, type HashtagOptions } from "../_lib/social";

const copy = {
  tr: { style: "Yazım", lower: "küçük harf", camel: "BaşHarfBüyük", keep: "Olduğu gibi", prefix: "# ekle", dedupe: "Tekrarları sil", max: "En fazla", all: "sınırsız", sep: "Ayırıcı", space: "Boşluk", line: "Satır", sample: "istanbul, Kahve, kahve sabah #yeni-yıl çay saati", in: "Kelimeler ya da etiketler", out: "Hashtag'ler" },
  en: { style: "Case", lower: "lowercase", camel: "CapitalFirst", keep: "As is", prefix: "Add #", dedupe: "Remove duplicates", max: "At most", all: "no limit", sep: "Separator", space: "Space", line: "Line", sample: "london, Coffee, coffee morning #new-year tea time", in: "Words or tags", out: "Hashtags" },
};

export default function HashtagFormatter({ toolId }: ToolUiProps) {
  const { locale } = useI18n();
  const c = copy[locale];
  const [o, setO] = useState<HashtagOptions>({ style: "lower", prefix: true, dedupe: true, max: 30, sep: "space" });
  const set = <K extends keyof HashtagOptions>(k: K) => (v: HashtagOptions[K]) => setO((p) => ({ ...p, [k]: v }));
  const transform = useCallback((t: string) => formatHashtags(t, o, locale).join(o.sep === "line" ? "\n" : " "), [o, locale]);
  return (
    <TextTool
      toolId={toolId}
      mono={false}
      sample={c.sample}
      inputLabel={c.in}
      outputLabel={c.out}
      transform={transform}
      controls={
        <>
          <Choice label={c.style} value={o.style} onChange={set("style")} options={(["lower", "camel", "keep"] as const).map((v) => ({ value: v, label: c[v] }))} />
          <Choice label={c.sep} value={o.sep} onChange={set("sep")} options={(["space", "line"] as const).map((v) => ({ value: v, label: c[v] }))} />
          <div className="w-56"><Slider label={c.max} value={o.max} min={0} max={30} display={(v) => (v ? String(v) : c.all)} onChange={set("max")} /></div>
          <Toggle label={c.prefix} checked={o.prefix} onChange={set("prefix")} />
          <Toggle label={c.dedupe} checked={o.dedupe} onChange={set("dedupe")} />
        </>
      }
    />
  );
}
