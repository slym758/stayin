"use client";

import { useCallback, useState } from "react";
import { useI18n } from "@/i18n/client";
import { ColorField, TextField } from "@/components/tool/controls";
import { Generator, SizeControls, useSize, type Draw } from "../_lib/Generator";
import { FONTS } from "../_lib/text";

const copy = {
  tr: { bg: "Arka plan", fg: "Yazı rengi", text: "Yazı", hint: "Boş bırakırsan ölçü yazılır (ör. 1200 × 630)." },
  en: { bg: "Background", fg: "Text colour", text: "Text", hint: "Leave empty to show the size (e.g. 1200 × 630)." },
};

export default function PlaceholderImage() {
  const c = copy[useI18n().locale];
  const { size, setSize } = useSize(1200, 630);
  const [bg, setBg] = useState("#c7bff3");
  const [fg, setFg] = useState("#1a1915");
  const [text, setText] = useState("");
  const draw = useCallback<Draw>(
    (g, w, h) => {
      g.fillStyle = bg;
      g.fillRect(0, 0, w, h);
      g.strokeStyle = fg;
      g.globalAlpha = 0.18;
      g.lineWidth = Math.max(1, Math.min(w, h) / 300);
      g.beginPath();
      g.moveTo(0, 0);
      g.lineTo(w, h);
      g.moveTo(w, 0);
      g.lineTo(0, h);
      g.stroke();
      g.globalAlpha = 1;
      const label = text.trim() || `${w} × ${h}`;
      let px = Math.min(w, h) / 6;
      g.font = `600 ${px}px ${FONTS.sans}`;
      while (g.measureText(label).width > w * 0.85 && px > 6) {
        px *= 0.9;
        g.font = `600 ${px}px ${FONTS.sans}`;
      }
      const m = g.measureText(label);
      const pad = px * 0.4;
      g.fillStyle = bg;
      g.fillRect((w - m.width) / 2 - pad, h / 2 - px * 0.7, m.width + pad * 2, px * 1.4);
      g.fillStyle = fg;
      g.textAlign = "center";
      g.textBaseline = "middle";
      g.fillText(label, w / 2, h / 2);
    },
    [bg, fg, text],
  );
  return (
    <Generator
      draw={draw}
      width={size.w}
      height={size.h}
      name="placeholder"
      controls={
        <>
          <SizeControls size={size} onChange={setSize} />
          <TextField label={c.text} hint={c.hint} value={text} onChange={setText} />
          <ColorField label={c.bg} value={bg} onChange={setBg} />
          <ColorField label={c.fg} value={fg} onChange={setFg} />
        </>
      }
    />
  );
}
