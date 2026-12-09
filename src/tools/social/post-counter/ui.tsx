"use client";

import { useId, useState } from "react";
import { useI18n } from "@/i18n/client";
import { CopyButton } from "@/components/ui/CopyButton";
import { PLATFORMS, graphemes, hashtags } from "./count";

const copy = {
  tr: { text: "Gönderi", left: "kaldı", over: "fazla", preview: "\"Devamını gör\" öncesi: {n}", tags: "Hashtag", words: "Kelime", sample: "Stayin ile dosyaların cihazında kalıyor. Resim, PDF ve daha fazlası, hepsi tarayıcıda 🔒 https://stayin.tools #gizlilik #araçlar", names: { "youtube-title": "YouTube başlık", "meta-title": "Google başlık", "meta-desc": "Google açıklama" } as Record<string, string> },
  en: { text: "Post", left: "left", over: "over", preview: "Before \"see more\": {n}", tags: "Hashtags", words: "Words", sample: "With Stayin your files stay on your device. Images, PDF and more, all in the browser 🔒 https://stayin.tools #privacy #tools", names: {} as Record<string, string> },
};

export default function PostCounter() {
  const { locale } = useI18n();
  const c = copy[locale];
  const id = useId();
  const [text, setText] = useState(c.sample);
  const tags = hashtags(text);
  const words = text.trim() ? text.trim().split(/\s+/).length : 0;
  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
      <div className="space-y-2">
        <label htmlFor={id} className="block text-sm font-medium">{c.text}</label>
        <textarea id={id} value={text} onChange={(e) => setText(e.currentTarget.value)} className="bg-paper border-ink h-72 w-full resize-y rounded-[12px] border-[1.5px] p-3 text-sm leading-relaxed" />
        <div className="flex flex-wrap items-center gap-3 text-sm">
          <span>{graphemes(text)} · {c.words}: {words} · {c.tags}: {tags.length}</span>
          <span className="ml-auto"><CopyButton text={text} /></span>
        </div>
      </div>
      <ul className="space-y-2" aria-live="polite">
        {PLATFORMS.map((p) => {
          const n = p.count(text);
          const over = n > p.limit;
          const pct = Math.min(100, (n / p.limit) * 100);
          return (
            <li key={p.id} className="bg-chalk border-ink rounded-[12px] border-[1.5px] px-3 py-2">
              <div className="flex items-baseline justify-between gap-2 text-sm">
                <span className="font-semibold">{c.names[p.id] ?? p.name}</span>
                <span className={`font-mono ${over ? "text-danger font-semibold" : ""}`}>
                  {n.toLocaleString(locale)} / {p.limit.toLocaleString(locale)} · {Math.abs(p.limit - n).toLocaleString(locale)} {over ? c.over : c.left}
                </span>
              </div>
              <div className="bg-line mt-1.5 h-1.5 overflow-hidden rounded-full">
                <div className={`h-full ${over ? "bg-danger" : pct > 90 ? "bg-orange" : "bg-ok"}`} style={{ width: `${pct}%` }} />
              </div>
              {p.preview && n > p.preview && <p className="text-graphite mt-1 truncate text-xs">{c.preview.replace("{n}", `${[...text].slice(0, p.preview).join("")}…`)}</p>}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
