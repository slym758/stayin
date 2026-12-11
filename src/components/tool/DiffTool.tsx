"use client";

import { useDeferredValue, useMemo, useState } from "react";
import { useI18n } from "@/i18n/client";
import { diffStats, diffText, unified, type Part } from "@/ops/diff";
import { CopyButton } from "@/components/ui/CopyButton";
import { Choice, Toggle } from "./controls";

const copy = {
  tr: {
    a: "Eski metin",
    b: "Yeni metin",
    by: "Karşılaştır",
    line: "Satır",
    word: "Kelime",
    char: "Karakter",
    view: "Görünüm",
    inline: "Tek sütun",
    split: "Yan yana",
    ignoreCase: "Büyük/küçük harfi yok say",
    ignoreSpace: "Boşluk farklarını yok say",
    added: "eklendi",
    removed: "silindi",
    same: "İki metin aynı.",
    result: "Farklar",
    copy: "Farkı kopyala",
    swap: "Yer değiştir",
  },
  en: {
    a: "Original",
    b: "Changed",
    by: "Compare by",
    line: "Line",
    word: "Word",
    char: "Character",
    view: "View",
    inline: "Inline",
    split: "Side by side",
    ignoreCase: "Ignore case",
    ignoreSpace: "Ignore whitespace",
    added: "added",
    removed: "removed",
    same: "The two texts are identical.",
    result: "Differences",
    copy: "Copy diff",
    swap: "Swap",
  },
};
const ADD = "rounded-sm bg-[#2e9e5b40] text-inherit";
const DEL =
  "rounded-sm bg-[#d4483b40] text-inherit line-through decoration-[#d4483b] decoration-2";

function Render({
  parts,
  show,
}: {
  parts: Part[];
  show: "add" | "del" | "both";
}) {
  return (
    <>
      {parts.map((p, i) =>
        p.kind === "same" ? (
          <span key={i}>{p.value}</span>
        ) : show === "both" || show === p.kind ? (
          <mark key={i} className={p.kind === "add" ? ADD : DEL}>
            {p.value}
          </mark>
        ) : null,
      )}
    </>
  );
}

/** Two texts in, a coloured difference out. Shared by the text, Markdown and code diff pages. */
export function DiffTool({
  sampleA = "",
  sampleB = "",
  mono = true,
  defaultBy = "line",
}: {
  sampleA?: string;
  sampleB?: string;
  mono?: boolean;
  defaultBy?: "line" | "word" | "char";
}) {
  const c = copy[useI18n().locale];
  const [a, setA] = useState(sampleA);
  const [b, setB] = useState(sampleB);
  const [by, setBy] = useState<"line" | "word" | "char">(defaultBy);
  const [view, setView] = useState<"inline" | "split">("split");
  const [ignoreCase, setIgnoreCase] = useState(false);
  const [ignoreSpace, setIgnoreSpace] = useState(false);
  const da = useDeferredValue(a),
    db = useDeferredValue(b);
  const parts = useMemo(
    () => diffText(da, db, by, { ignoreCase, ignoreSpace }),
    [da, db, by, ignoreCase, ignoreSpace],
  );
  const stats = diffStats(parts, by);
  const box = `w-full resize-y rounded-[18px] border border-ink bg-paper p-3 text-sm leading-relaxed h-56 ${mono ? "font-mono" : ""}`;
  const out = `min-h-24 overflow-auto rounded-[18px] border border-ink bg-chalk p-3 text-sm leading-relaxed whitespace-pre-wrap break-words ${mono ? "font-mono" : ""}`;
  const changed = stats.added + stats.removed > 0;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-end gap-x-6 gap-y-3">
        <Choice
          label={c.by}
          value={by}
          onChange={setBy}
          options={(["line", "word", "char"] as const).map((v) => ({
            value: v,
            label: c[v],
          }))}
        />
        <Choice
          label={c.view}
          value={view}
          onChange={setView}
          options={(["split", "inline"] as const).map((v) => ({
            value: v,
            label: c[v],
          }))}
        />
        <Toggle
          label={c.ignoreCase}
          checked={ignoreCase}
          onChange={setIgnoreCase}
        />
        <Toggle
          label={c.ignoreSpace}
          checked={ignoreSpace}
          onChange={setIgnoreSpace}
        />
      </div>
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <label className="block text-sm font-medium">
          {c.a}
          <textarea
            spellCheck={false}
            value={a}
            onChange={(e) => setA(e.currentTarget.value)}
            className={`${box} mt-1`}
          />
        </label>
        <label className="block text-sm font-medium">
          {c.b}
          <textarea
            spellCheck={false}
            value={b}
            onChange={(e) => setB(e.currentTarget.value)}
            className={`${box} mt-1`}
          />
        </label>
      </div>
      <div className="flex flex-wrap items-center gap-3">
        <h2 className="font-display text-lg font-bold">{c.result}</h2>
        <span className="font-mono text-sm" aria-live="polite">
          <span className="text-[#2e9e5b]">
            +{stats.added} {c.added}
          </span>{" "}
          ·{" "}
          <span className="text-[#d4483b]">
            −{stats.removed} {c.removed}
          </span>
        </span>
        <span className="ms-auto flex gap-2">
          <button
            type="button"
            className="text-graphite text-sm underline-offset-4 hover:underline"
            onClick={() => {
              setA(b);
              setB(a);
            }}
          >
            {c.swap}
          </button>
          <CopyButton text={unified(parts)} />
        </span>
      </div>
      {!changed ? (
        <p className="rounded-[18px] border border-ink bg-chalk p-3 text-sm">
          {c.same}
        </p>
      ) : view === "inline" ? (
        <div className={out}>
          <Render parts={parts} show="both" />
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          <div className={out} aria-label={c.a}>
            <Render parts={parts} show="del" />
          </div>
          <div className={out} aria-label={c.b}>
            <Render parts={parts} show="add" />
          </div>
        </div>
      )}
    </div>
  );
}
