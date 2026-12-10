"use client";

import { useDeferredValue, useState } from "react";
import { useI18n } from "@/i18n/client";
import { FANCY, fancy } from "@/ops/text";
import { CopyButton } from "@/components/ui/CopyButton";

/** Every Unicode style at once, each with its own copy button. */
export function FancyTool() {
  const { locale } = useI18n();
  const [text, setText] = useState(locale === "tr" ? "Merhaba dünya" : "Hello world");
  const d = useDeferredValue(text);
  return (
    <div className="space-y-4">
      <label className="block text-sm font-medium">
        {locale === "tr" ? "Yazın" : "Your text"}
        <input value={text} onChange={(e) => setText(e.currentTarget.value)} className="mt-1 w-full rounded-[12px] border-[1.5px] border-ink bg-paper p-3 text-lg" />
      </label>
      <ul className="grid grid-cols-1 gap-2 md:grid-cols-2">
        {Object.entries(FANCY).map(([k, s]) => {
          const out = fancy(d || "Aa", k);
          return (
            <li key={k} className="flex items-center gap-3 rounded-[12px] border-[1.5px] border-ink bg-chalk p-3">
              <div className="min-w-0 flex-1">
                <p className="text-graphite text-xs">{s.name[locale]}</p>
                <p className="truncate text-lg" lang="und">{out}</p>
              </div>
              <CopyButton compact text={out} />
            </li>
          );
        })}
      </ul>
      <p className="text-graphite text-xs">
        {locale === "tr"
          ? "Bu harfler özel Unicode karakterleridir; ekran okuyucular bunları düzgün okuyamayabilir ve bazı uygulamalar arama yaparken tanımaz. Kullanıcı adı ve kısa vurgu için idealdir, uzun metin için değil."
          : "These are special Unicode characters; screen readers may not read them well and some apps won't find them in search. Great for names and short emphasis, not long text."}
      </p>
    </div>
  );
}
