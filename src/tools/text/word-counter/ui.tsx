"use client";

import { useDeferredValue, useMemo, useState } from "react";
import { useI18n } from "@/i18n/client";
import { countText } from "./count";

const copy = {
  tr: { label: "Metnin", placeholder: "Metni buraya yaz ya da yapıştır", words: "Kelime", characters: "Karakter", noSpaces: "Boşluksuz", sentences: "Cümle", paragraphs: "Paragraf", reading: "Okuma süresi", min: "dk" },
  en: { label: "Your text", placeholder: "Type or paste your text here", words: "Words", characters: "Characters", noSpaces: "No spaces", sentences: "Sentences", paragraphs: "Paragraphs", reading: "Reading time", min: "min" },
};

export default function WordCounter() {
  const { locale } = useI18n();
  const c = copy[locale];
  const [text, setText] = useState("");
  const deferred = useDeferredValue(text);
  const s = useMemo(() => countText(deferred, locale), [deferred, locale]);
  const n = (v: number) => v.toLocaleString(locale);
  const stats = [
    [c.words, n(s.words)],
    [c.characters, n(s.characters)],
    [c.noSpaces, n(s.charactersNoSpaces)],
    [c.sentences, n(s.sentences)],
    [c.paragraphs, n(s.paragraphs)],
    [c.reading, `${n(s.readingMinutes)} ${c.min}`],
  ];

  return (
    <div className="space-y-4">
      <dl className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6" aria-live="polite">
        {stats.map(([label, value]) => (
          <div key={label} className="rounded-[12px] border-[1.5px] border-ink bg-chalk p-3">
            <dt className="text-graphite text-sm">{label}</dt>
            <dd className="font-display text-2xl font-bold">{value}</dd>
          </div>
        ))}
      </dl>
      <label htmlFor="wc" className="sr-only">{c.label}</label>
      <textarea
        id="wc"
        value={text}
        placeholder={c.placeholder}
        onChange={(e) => setText(e.currentTarget.value)}
        className="min-h-80 w-full resize-y rounded-[12px] border-[1.5px] border-ink bg-paper p-4 text-base leading-relaxed"
      />
    </div>
  );
}
