"use client";

import { useState } from "react";
import { useI18n } from "@/i18n/client";
import { Choice } from "@/components/tool/controls";
import { SplitLayout, TextArea } from "@/components/tool/Panels";
import { CopyButton } from "@/components/ui/CopyButton";
import { splitThread } from "../_lib/social";

const LIMITS: [number, string][] = [[280, "X"], [500, "Threads / Mastodon"], [300, "Bluesky"], [3000, "LinkedIn"]];
const copy = {
  tr: { text: "Uzun metin", limit: "Platform sınırı", num: "Numaralandırma", none: "Yok", slash: "1/5", emoji: "🧵 1/5", posts: "{n} gönderi", copyAll: "Hepsi", ph: "Yazını buraya yapıştır; paragraf ve cümle sonlarından bölünür." },
  en: { text: "Long text", limit: "Platform limit", num: "Numbering", none: "None", slash: "1/5", emoji: "🧵 1/5", posts: "{n} posts", copyAll: "All", ph: "Paste your text here; it splits at paragraph and sentence ends." },
};

export default function ThreadSplitter() {
  const c = copy[useI18n().locale];
  const [text, setText] = useState("");
  const [limit, setLimit] = useState(280);
  const [num, setNum] = useState<"none" | "slash" | "emoji">("slash");
  const posts = splitThread(text, limit, num);
  return (
    <SplitLayout
      aside={
        <>
          <Choice label={c.limit} value={limit} onChange={setLimit} options={LIMITS.map(([v, l]) => ({ value: v, label: `${l} · ${v}` }))} />
          <Choice label={c.num} value={num} onChange={setNum} options={(["none", "slash", "emoji"] as const).map((v) => ({ value: v, label: c[v] }))} />
        </>
      }
    >
      <TextArea label={c.text} value={text} onChange={setText} rows={8} mono={false} />
      {!text && <p className="text-graphite text-sm">{c.ph}</p>}
      {posts.length > 0 && (
        <>
          <div className="flex items-center justify-between gap-2">
            <p className="font-display text-lg font-bold">{c.posts.replace("{n}", String(posts.length))}</p>
            <CopyButton text={posts.join("\n\n")} />
          </div>
          <ol className="space-y-3">
            {posts.map((p, i) => (
              <li key={i} className="rounded-[12px] border-[1.5px] border-ink bg-chalk p-4">
                <p className="text-sm leading-relaxed whitespace-pre-wrap">{p}</p>
                <div className="mt-3 flex items-center justify-between gap-2">
                  <span className="text-graphite font-mono text-xs">{[...p].length} / {limit}</span>
                  <CopyButton compact text={p} />
                </div>
              </li>
            ))}
          </ol>
        </>
      )}
    </SplitLayout>
  );
}
