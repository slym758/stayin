"use client";

import { useId } from "react";
import { useI18n } from "@/i18n/client";
import { Choice, ColorField, Toggle } from "@/components/tool/controls";
import type { Anchor9, FontKey, TextEffect } from "./text";

const copy = {
  tr: {
    text: "Yazı", font: "Yazı tipi", sans: "Sade", serif: "Tırnaklı", mono: "Daktilo", impact: "Kalın başlık", hand: "El yazısı",
    color: "Yazı rengi", bold: "Kalın", effect: "Efekt", none: "Yok", shadow: "Gölge", outline: "Kontur", box: "Kutu", accent: "Efekt rengi", position: "Konum",
  },
  en: {
    text: "Text", font: "Font", sans: "Clean", serif: "Serif", mono: "Typewriter", impact: "Bold display", hand: "Handwritten",
    color: "Text colour", bold: "Bold", effect: "Effect", none: "None", shadow: "Shadow", outline: "Outline", box: "Box", accent: "Effect colour", position: "Position",
  },
};

export function TextArea({ label, value, onChange, rows = 3 }: { label?: string; value: string; onChange: (v: string) => void; rows?: number }) {
  const c = copy[useI18n().locale];
  const id = useId();
  return (
    <div>
      <label htmlFor={id} className="mb-1 block text-sm font-medium">{label ?? c.text}</label>
      <textarea id={id} rows={rows} value={value} onChange={(e) => onChange(e.currentTarget.value)} className="bg-paper w-full resize-y rounded-[10px] border-[1.5px] border-ink px-3 py-2 text-sm" />
    </div>
  );
}

export function FontChoice({ value, onChange }: { value: FontKey; onChange: (v: FontKey) => void }) {
  const c = copy[useI18n().locale];
  return <Choice<FontKey> label={c.font} value={value} onChange={onChange} options={(["sans", "serif", "mono", "impact", "hand"] as const).map((v) => ({ value: v, label: c[v] }))} />;
}

export function StyleControls(p: {
  color: string;
  onColor: (v: string) => void;
  bold: boolean;
  onBold: (v: boolean) => void;
  effect: TextEffect;
  onEffect: (v: TextEffect) => void;
  accent: string;
  onAccent: (v: string) => void;
}) {
  const c = copy[useI18n().locale];
  return (
    <>
      <ColorField label={c.color} value={p.color} onChange={p.onColor} />
      <Toggle label={c.bold} checked={p.bold} onChange={p.onBold} />
      <Choice<TextEffect> label={c.effect} value={p.effect} onChange={p.onEffect} options={(["none", "shadow", "outline", "box"] as const).map((v) => ({ value: v, label: c[v] }))} />
      {p.effect !== "none" && <ColorField label={c.accent} value={p.accent} onChange={p.onAccent} />}
    </>
  );
}

const GRID: Anchor9[] = ["tl", "tc", "tr", "ml", "mc", "mr", "bl", "bc", "br"];
const ARROWS: Record<Anchor9, string> = { tl: "↖", tc: "↑", tr: "↗", ml: "←", mc: "•", mr: "→", bl: "↙", bc: "↓", br: "↘" };

/** 3×3 position picker. */
export function AnchorPicker({ value, onChange, label }: { value: Anchor9; onChange: (v: Anchor9) => void; label?: string }) {
  const c = copy[useI18n().locale];
  return (
    <fieldset>
      <legend className="mb-1 text-sm font-medium">{label ?? c.position}</legend>
      <div className="grid w-32 grid-cols-3 gap-1">
        {GRID.map((a) => (
          <button
            key={a}
            type="button"
            aria-pressed={value === a}
            aria-label={a}
            onClick={() => onChange(a)}
            className={`grid h-9 place-items-center rounded-[8px] border-[1.5px] border-ink text-sm ${value === a ? "bg-cat text-[#1A1915]" : "bg-paper"}`}
          >
            {ARROWS[a]}
          </button>
        ))}
      </div>
    </fieldset>
  );
}
