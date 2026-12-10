"use client";

import { useCallback, useState } from "react";
import { useI18n } from "@/i18n/client";
import { Choice, ColorField, Slider } from "@/components/tool/controls";
import { Button } from "@/components/ui/Button";
import { CopyButton } from "@/components/ui/CopyButton";
import { Generator, SizeControls, useSize, type Draw } from "../_lib/Generator";
import { Panel } from "../_lib/ImageInput";

type Kind = "linear" | "radial" | "conic";
const copy = {
  tr: { kind: "Tür", linear: "Doğrusal", radial: "Dairesel", conic: "Konik", angle: "Açı", color: "Renk", add: "Renk ekle", remove: "Son rengi kaldır", presets: "Hazır geçişler", css: "CSS kodu" },
  en: { kind: "Type", linear: "Linear", radial: "Radial", conic: "Conic", angle: "Angle", color: "Colour", add: "Add colour", remove: "Remove last colour", presets: "Presets", css: "CSS code" },
};
const PRESETS = [["#ff8a5b", "#f8c79e"], ["#c7bff3", "#b4d5f3"], ["#aee0c8", "#f2dc96"], ["#f3b3c5", "#e9b8e4", "#c7bff3"], ["#1a1915", "#ff5b1f"], ["#4f7cf7", "#7fd6e8", "#aee0c8"]];

export default function GradientGenerator() {
  const c = copy[useI18n().locale];
  const { size, setSize } = useSize();
  const [kind, setKind] = useState<Kind>("linear");
  const [angle, setAngle] = useState(135);
  const [colors, setColors] = useState(PRESETS[0]);

  const draw = useCallback<Draw>(
    (g, w, h) => {
      const a = ((angle - 90) * Math.PI) / 180;
      // CSS-style linear gradient: the line spans the box's projection on the angle.
      const len = Math.abs(w * Math.cos(a)) + Math.abs(h * Math.sin(a));
      const grad =
        kind === "linear"
          ? g.createLinearGradient(w / 2 - (Math.cos(a) * len) / 2, h / 2 - (Math.sin(a) * len) / 2, w / 2 + (Math.cos(a) * len) / 2, h / 2 + (Math.sin(a) * len) / 2)
          : kind === "radial"
            ? g.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, Math.hypot(w, h) / 2)
            : g.createConicGradient(a, w / 2, h / 2);
      const list = kind === "conic" ? [...colors, colors[0]] : colors;
      list.forEach((col, i) => grad.addColorStop(i / (list.length - 1), col));
      g.fillStyle = grad;
      g.fillRect(0, 0, w, h);
    },
    [kind, angle, colors],
  );
  const stops = colors.join(", ");
  const css = kind === "linear" ? `linear-gradient(${angle}deg, ${stops})` : kind === "radial" ? `radial-gradient(circle, ${stops})` : `conic-gradient(from ${angle}deg, ${stops}, ${colors[0]})`;

  return (
    <Generator
      draw={draw}
      width={size.w}
      height={size.h}
      name="gradient"
      below={
        <Panel title={c.css} actions={<CopyButton text={`background: ${css};`} />}>
          <code className="block font-mono text-sm break-all">background: {css};</code>
        </Panel>
      }
      controls={
        <>
          <fieldset>
            <legend className="mb-1 text-sm font-medium">{c.presets}</legend>
            <div className="flex flex-wrap gap-2">
              {PRESETS.map((p) => (
                <button key={p.join()} type="button" aria-label={p.join(" → ")} onClick={() => setColors(p)} className="size-9 rounded-[8px] border-[1.5px] border-ink" style={{ background: `linear-gradient(135deg, ${p.join(", ")})` }} />
              ))}
            </div>
          </fieldset>
          <Choice<Kind> label={c.kind} value={kind} onChange={setKind} options={(["linear", "radial", "conic"] as const).map((v) => ({ value: v, label: c[v] }))} />
          {kind !== "radial" && <Slider label={c.angle} value={angle} min={0} max={360} display={(v) => `${v}°`} onChange={setAngle} />}
          {colors.map((col, i) => (
            <ColorField key={i} label={`${c.color} ${i + 1}`} value={col} onChange={(v) => setColors((p) => p.map((x, j) => (j === i ? v : x)))} />
          ))}
          <div className="grid grid-cols-2 gap-2">
            <Button disabled={colors.length >= 5} onClick={() => setColors((p) => [...p, p[p.length - 1]])}>{c.add}</Button>
            <Button disabled={colors.length <= 2} onClick={() => setColors((p) => p.slice(0, -1))}>{c.remove}</Button>
          </div>
          <SizeControls size={size} onChange={setSize} />
        </>
      }
    />
  );
}
