"use client";

import { useDeferredValue, useEffect, useMemo, useState } from "react";
import { useI18n } from "@/i18n/client";
import { takeHandoff } from "@/core/handoff";
import { duration, fullStats, type FullStats } from "./stats";

type Key = keyof FullStats;
const LABELS: Record<Key, { tr: string; en: string }> = {
  words: { tr: "Kelime", en: "Words" },
  characters: { tr: "Karakter", en: "Characters" },
  charactersNoSpaces: { tr: "Boşluksuz karakter", en: "Characters, no spaces" },
  letters: { tr: "Harf", en: "Letters" },
  bytes: { tr: "Bayt (UTF-8)", en: "Bytes (UTF-8)" },
  sentences: { tr: "Cümle", en: "Sentences" },
  paragraphs: { tr: "Paragraf", en: "Paragraphs" },
  lines: { tr: "Satır", en: "Lines" },
  blankLines: { tr: "Boş satır", en: "Blank lines" },
  longestLine: { tr: "En uzun satır (karakter)", en: "Longest line (chars)" },
  uniqueWords: { tr: "Farklı kelime", en: "Unique words" },
  avgWordLength: { tr: "Ort. kelime uzunluğu", en: "Avg. word length" },
  avgSentenceWords: { tr: "Ort. cümle (kelime)", en: "Avg. sentence (words)" },
  longestSentenceWords: { tr: "En uzun cümle (kelime)", en: "Longest sentence (words)" },
  readingSeconds: { tr: "Okuma süresi", en: "Reading time" },
  speakingSeconds: { tr: "Konuşma süresi", en: "Speaking time" },
};
const ALL = Object.keys(LABELS) as Key[];

/** A live text-statistics page; `focus` picks the big numbers shown first. */
export function StatsTool({ toolId, focus }: { toolId: string; focus: Key[] }) {
  const { locale } = useI18n();
  const [text, setText] = useState("");
  const [handoff] = useState(() => takeHandoff(toolId));
  useEffect(() => { if (handoff?.[0]) void handoff[0].text().then(setText); }, [handoff]);
  const d = useDeferredValue(text);
  const s = useMemo(() => fullStats(d, locale), [d, locale]);
  const fmt = (k: Key) => (k === "readingSeconds" || k === "speakingSeconds" ? duration(s[k], locale) : s[k].toLocaleString(locale, { maximumFractionDigits: 1 }));
  const rest = ALL.filter((k) => !focus.includes(k));
  return (
    <div className="space-y-4">
      <dl className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4" aria-live="polite">
        {focus.map((k) => (
          <div key={k} className="rounded-[12px] border-[1.5px] border-ink bg-chalk p-3">
            <dt className="text-graphite text-sm">{LABELS[k][locale]}</dt>
            <dd className="font-display text-2xl font-bold">{fmt(k)}</dd>
          </div>
        ))}
      </dl>
      <label htmlFor="stats-text" className="sr-only">{locale === "tr" ? "Metin" : "Text"}</label>
      <textarea
        id="stats-text"
        value={text}
        placeholder={locale === "tr" ? "Metni buraya yaz ya da yapıştır" : "Type or paste your text here"}
        onChange={(e) => setText(e.currentTarget.value)}
        className="min-h-72 w-full resize-y rounded-[12px] border-[1.5px] border-ink bg-paper p-4 text-base leading-relaxed"
      />
      <details className="rounded-[12px] border-[1.5px] border-ink bg-chalk p-3">
        <summary className="cursor-pointer text-sm font-medium">{locale === "tr" ? "Bütün istatistikler" : "All statistics"}</summary>
        <dl className="mt-3 grid grid-cols-1 gap-x-6 gap-y-1 text-sm sm:grid-cols-2">
          {rest.map((k) => (
            <div key={k} className="flex justify-between gap-3 border-b border-ink/15 py-1">
              <dt className="text-graphite">{LABELS[k][locale]}</dt>
              <dd className="font-mono">{fmt(k)}</dd>
            </div>
          ))}
        </dl>
      </details>
    </div>
  );
}
