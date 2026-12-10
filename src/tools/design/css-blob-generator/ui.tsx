"use client";

import { useState } from "react";
import { useI18n } from "@/i18n/client";
import { ColorField, Slider, Toggle } from "@/components/tool/controls";
import { Button } from "@/components/ui/Button";
import { intBetween } from "@/core/random";
import { CssStudio } from "../_lib/CssStudio";
import { cssText } from "../_lib/css";

const copy = {
  tr: { again: "Yeni şekil", wobble: "Düzensizlik", color: "Renk", color2: "İkinci renk", gradient: "Renk geçişi", animate: "Hareketli", size: "Boyut" },
  en: { again: "New shape", wobble: "Irregularity", color: "Colour", color2: "Second colour", gradient: "Gradient", animate: "Animated", size: "Size" },
};

/** Eight radii (4 horizontal / 4 vertical) where each pair sums to 100%, so the blob stays closed. */
function blob(wobble: number): string {
  const lo = 50 - wobble, hi = 50 + wobble;
  const v = Array.from({ length: 4 }, () => intBetween(lo, hi));
  return `${v[0]}% ${100 - v[0]}% ${v[1]}% ${100 - v[1]}% / ${v[2]}% ${v[3]}% ${100 - v[3]}% ${100 - v[2]}%`;
}

export default function CssBlob() {
  const c = copy[useI18n().locale];
  const [wobble, setWobble] = useState(22);
  const [shape, setShape] = useState(() => blob(22));
  const [shape2, setShape2] = useState(() => blob(22));
  const [color, setColor] = useState("#ff8a5b");
  const [color2, setColor2] = useState("#c7bff3");
  const [gradient, setGradient] = useState(true);
  const [animate, setAnimate] = useState(false);
  const [size, setSize] = useState(260);
  const bg = gradient ? `linear-gradient(135deg, ${color}, ${color2})` : color;
  const decl = { width: `${size}px`, height: `${size}px`, background: bg, borderRadius: shape, animation: animate ? "blob 8s ease-in-out infinite alternate" : undefined };
  const code = cssText(decl, ".blob") + (animate ? `\n\n@keyframes blob {\n  to { border-radius: ${shape2}; }\n}` : "");
  return (
    <CssStudio
      code={code}
      controls={
        <>
          <Button variant="primary" className="w-full" onClick={() => { setShape(blob(wobble)); setShape2(blob(wobble)); }}>{c.again}</Button>
          <Slider label={c.wobble} value={wobble} min={5} max={40} onChange={(v) => { setWobble(v); setShape(blob(v)); setShape2(blob(v)); }} />
          <Slider label={c.size} value={size} min={120} max={320} display={(v) => `${v}px`} onChange={setSize} />
          <ColorField label={c.color} value={color} onChange={setColor} />
          <Toggle label={c.gradient} checked={gradient} onChange={setGradient} />
          {gradient && <ColorField label={c.color2} value={color2} onChange={setColor2} />}
          <Toggle label={c.animate} checked={animate} onChange={setAnimate} />
        </>
      }
    >
      <style>{`@keyframes stayin-blob{to{border-radius:${shape2}}}`}</style>
      <div style={{ width: size, height: size, background: bg, borderRadius: shape, transition: "border-radius 0.6s", animation: animate ? "stayin-blob 8s ease-in-out infinite alternate" : undefined }} />
    </CssStudio>
  );
}
