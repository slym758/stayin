"use client";

import { useState } from "react";
import { useI18n } from "@/i18n/client";
import { TextField } from "@/components/tool/controls";
import { CopyButton } from "@/components/ui/CopyButton";
import { contrast, formats, parseColor, type Rgb } from "./color";

const copy = {
  tr: { input: "Renk", hint: "#FF5B1F, rgb(255 91 31), hsl(16 100% 56%)", invalid: "Bu bir renk kodu değil", pick: "Renk seç", contrast: "Kontrast", on: "üzerinde", white: "Beyaz metin", black: "Siyah metin" },
  en: { input: "Color", hint: "#FF5B1F, rgb(255 91 31), hsl(16 100% 56%)", invalid: "Not a color code", pick: "Pick a color", contrast: "Contrast", on: "on", white: "White text", black: "Black text" },
};

const WHITE: Rgb = { r: 255, g: 255, b: 255, a: 1 };
const BLACK: Rgb = { r: 0, g: 0, b: 0, a: 1 };

export default function ColorConverter() {
  const c = copy[useI18n().locale];
  const [text, setText] = useState("#FF5B1F");
  const color = parseColor(text);
  const f = color ? formats(color) : null;
  const grade = (r: number) => (r >= 7 ? "AAA" : r >= 4.5 ? "AA" : r >= 3 ? "AA Large" : "—");
  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
      <div className="space-y-4">
        <div className="flex items-end gap-3">
          <div className="flex-1"><TextField label={c.input} hint={c.hint} mono value={text} onChange={setText} /></div>
          <label className="mb-5 block">
            <span className="sr-only">{c.pick}</span>
            <input type="color" value={f ? f.hex.slice(0, 7).toLowerCase() : "#000000"} onChange={(e) => setText(e.currentTarget.value.toUpperCase())} className="border-ink size-10 cursor-pointer rounded-[10px] border-[1.5px] bg-transparent" />
          </label>
        </div>
        {!f ? (
          <p role="alert" className="text-danger">{c.invalid}</p>
        ) : (
          <ul className="space-y-2">
            {(["hex", "rgb", "hsl"] as const).map((k) => (
              <li key={k} className="bg-chalk border-ink flex items-center gap-3 rounded-[12px] border-[1.5px] p-3">
                <span className="w-12 text-sm font-semibold uppercase">{k}</span>
                <code className="flex-1 font-mono text-sm">{f[k]}</code>
                <CopyButton text={f[k]} />
              </li>
            ))}
          </ul>
        )}
      </div>
      {color && f && (
        <div className="space-y-3">
          <div className="border-ink h-32 rounded-[14px] border-[1.5px]" style={{ background: f.rgb }} />
          <p className="text-sm font-medium">{c.contrast}</p>
          {([[WHITE, c.white], [BLACK, c.black]] as const).map(([fg, label]) => {
            const r = contrast(color, fg);
            return (
              <div key={label} className="border-ink flex items-center justify-between rounded-[12px] border-[1.5px] p-3" style={{ background: f.hex.slice(0, 7), color: fg === WHITE ? "#fff" : "#000" }}>
                <span className="font-semibold">{label}</span>
                <span className="font-mono text-sm">{r}:1 · {grade(r)}</span>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
