"use client";

import { useState } from "react";
import { ArrowLeft, ArrowRight, RotateCcw, RotateCw, Trash2, Undo2 } from "lucide-react";
import { useI18n } from "@/i18n/client";
import { ResultFiles } from "@/components/tool/ResultFiles";
import { Button } from "@/components/ui/Button";
import type { ToolUiProps } from "@/components/tool/types";
import { usePdfInput } from "../_lib/PdfPicker";
import { usePdfThumbs } from "../_lib/usePdfThumbs";
import mod, { type PagePlan } from "./run";

const copy = {
  tr: { loading: "Sayfalar hazırlanıyor…", page: "Sayfa {n}", left: "Sola taşı", right: "Sağa taşı", rotL: "Sola döndür", rotR: "Sağa döndür", del: "Sil", restore: "Silinenleri geri getir", reset: "Sıfırla", save: "PDF olarak kaydet", other: "Başka PDF", count: "{n} sayfa · {d} silinecek", hint: "Sayfaları sürükleyerek de sıralayabilirsin.", saving: "Kaydediliyor…" },
  en: { loading: "Preparing pages…", page: "Page {n}", left: "Move left", right: "Move right", rotL: "Rotate left", rotR: "Rotate right", del: "Delete", restore: "Bring back deleted", reset: "Reset", save: "Save as PDF", other: "Another PDF", count: "{n} pages · {d} to delete", hint: "You can also drag pages to reorder them.", saving: "Saving…" },
};

export default function OrganizePdf({ toolId }: ToolUiProps) {
  const { t, locale } = useI18n();
  const c = copy[locale];
  const { file, setFile, picker } = usePdfInput(toolId);
  const thumbs = usePdfThumbs(file);
  // null = untouched (natural order); filled lazily once the page count is known.
  const [edit, setEdit] = useState<{ file: File | null; plan: PagePlan[] | null }>({ file: null, plan: null });
  const [dragging, setDragging] = useState<number | null>(null);
  const [result, setResult] = useState<{ file: File | null; out: File | null }>({ file: null, out: null });
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  if (!file) return picker;
  if (thumbs.error)
    return (
      <div className="space-y-3">
        <p role="alert" className="text-danger">{t.errors[thumbs.error] ?? thumbs.error}</p>
        <Button onClick={() => setFile(null)}>{c.other}</Button>
      </div>
    );
  if (!thumbs.count) return <p aria-live="polite">{c.loading}</p>;

  const natural = Array.from({ length: thumbs.count }, (_, index) => ({ index, rotate: 0 }));
  const plan = edit.file === file && edit.plan ? edit.plan : natural;
  const deleted = natural.filter((p) => !plan.some((q) => q.index === p.index)).length;
  const out = result.file === file ? result.out : null;
  const update = (next: PagePlan[]) => {
    setEdit({ file, plan: next });
    setResult({ file, out: null });
  };
  const move = (from: number, to: number) => {
    if (to < 0 || to >= plan.length || from === to) return;
    const next = [...plan];
    const [p] = next.splice(from, 1);
    next.splice(to, 0, p);
    update(next);
  };
  const rotate = (i: number, d: number) => update(plan.map((p, n) => (n === i ? { ...p, rotate: (p.rotate + d + 360) % 360 } : p)));
  const save = async () => {
    setBusy(true);
    setError("");
    try {
      const [pdf] = await mod.run([file], { pages: plan });
      setResult({ file, out: pdf });
    } catch (e) {
      setError(e instanceof Error ? (t.errors[e.message] ?? e.message) : String(e));
    } finally {
      setBusy(false);
    }
  };
  const btn = "hover:bg-hover grid size-8 place-items-center rounded-md disabled:opacity-30";

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2">
        <Button variant="primary" disabled={busy || plan.length === 0} onClick={() => void save()}>{busy ? c.saving : c.save}</Button>
        <Button disabled={edit.plan === null || edit.file !== file} onClick={() => update(natural)}><Undo2 size={16} aria-hidden="true" />{c.reset}</Button>
        <Button onClick={() => { setFile(null); setEdit({ file: null, plan: null }); }}>{c.other}</Button>
        <p className="text-graphite text-sm">{c.count.replace("{n}", String(plan.length)).replace("{d}", String(deleted))} · {c.hint}</p>
      </div>
      {error && <p role="alert" className="text-danger">{error}</p>}
      {out && <ResultFiles toolId={toolId} inputs={[file]} outputs={[out]} compareSizes={false} />}
      <ol className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-6">
        {plan.map((p, i) => (
          <li
            key={`${p.index}`}
            draggable
            onDragStart={(e) => { setDragging(i); e.dataTransfer.effectAllowed = "move"; }}
            onDragOver={(e) => { e.preventDefault(); e.dataTransfer.dropEffect = "move"; }}
            onDrop={(e) => { e.preventDefault(); if (dragging !== null) move(dragging, i); setDragging(null); }}
            onDragEnd={() => setDragging(null)}
            className={`bg-chalk border-ink cursor-grab rounded-[12px] border-[1.5px] p-2 active:cursor-grabbing ${dragging === i ? "opacity-40" : ""}`}
          >
            <div className="grid aspect-[3/4] place-items-center overflow-hidden rounded-[8px] bg-white">
              {thumbs.images[p.index] ? (
                // eslint-disable-next-line @next/next/no-img-element -- rendered page preview
                <img src={thumbs.images[p.index]} alt={c.page.replace("{n}", String(p.index + 1))} draggable={false} className="max-h-full max-w-full shadow-sm transition-transform" style={{ transform: `rotate(${p.rotate}deg)` }} />
              ) : (
                <span className="text-graphite text-xs">{p.index + 1}</span>
              )}
            </div>
            <div className="mt-1 flex items-center justify-between">
              <span className="font-mono text-xs">{i + 1}<span className="text-graphite">{p.index !== i ? ` (${p.index + 1})` : ""}</span></span>
              <div className="flex">
                <button type="button" className={btn} aria-label={c.left} disabled={i === 0} onClick={() => move(i, i - 1)}><ArrowLeft size={14} /></button>
                <button type="button" className={btn} aria-label={c.right} disabled={i === plan.length - 1} onClick={() => move(i, i + 1)}><ArrowRight size={14} /></button>
                <button type="button" className={btn} aria-label={c.rotL} onClick={() => rotate(i, -90)}><RotateCcw size={14} /></button>
                <button type="button" className={btn} aria-label={c.rotR} onClick={() => rotate(i, 90)}><RotateCw size={14} /></button>
                <button type="button" className={`${btn} hover:text-danger`} aria-label={c.del} onClick={() => update(plan.filter((_, n) => n !== i))}><Trash2 size={14} /></button>
              </div>
            </div>
          </li>
        ))}
      </ol>
      {deleted > 0 && <Button onClick={() => update([...plan, ...natural.filter((q) => !plan.some((p) => p.index === q.index))])}>{c.restore}</Button>}
    </div>
  );
}
