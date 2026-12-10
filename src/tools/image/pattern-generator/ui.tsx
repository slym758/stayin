"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { useI18n } from "@/i18n/client";
import { downloadFile } from "@/core/files";
import { Choice, ColorField, Slider, Toggle } from "@/components/tool/controls";
import { Button } from "@/components/ui/Button";
import { CopyButton } from "@/components/ui/CopyButton";
import { Generator, SizeControls, useSize, type Draw } from "../_lib/Generator";
import { Panel } from "../_lib/ImageInput";
import { PATTERN_KINDS, patternCss, patternTile, type PatternKind } from "../_lib/patterns";

const copy = {
  tr: {
    kind: "Desen", scale: "Ölçek", stroke: "Kalınlık", fg: "Desen rengi", bg: "Zemin rengi", transparent: "Saydam zemin", css: "CSS kodu", svg: "SVG karo indir",
    dots: "Noktalar", grid: "Izgara", stripes: "Çizgiler", checker: "Dama", zigzag: "Zikzak", waves: "Dalgalar", triangles: "Üçgenler", plus: "Artılar", diamonds: "Baklava", circles: "Halkalar",
  },
  en: {
    kind: "Pattern", scale: "Scale", stroke: "Weight", fg: "Pattern colour", bg: "Background", transparent: "Transparent background", css: "CSS code", svg: "Download SVG tile",
    dots: "Dots", grid: "Grid", stripes: "Stripes", checker: "Checker", zigzag: "Zigzag", waves: "Waves", triangles: "Triangles", plus: "Plus signs", diamonds: "Diamonds", circles: "Rings",
  },
};

export default function PatternGenerator() {
  const c = copy[useI18n().locale];
  const { size, setSize } = useSize();
  const [kind, setKind] = useState<PatternKind>("dots");
  const [scale, setScale] = useState(40);
  const [stroke, setStroke] = useState(2);
  const [fg, setFg] = useState("#1a1915");
  const [bg, setBg] = useState("#f8c79e");
  const [transparent, setTransparent] = useState(false);
  const svg = useMemo(() => patternTile(kind, scale, fg, transparent ? "transparent" : bg, stroke), [kind, scale, fg, bg, transparent, stroke]);
  const [tile, setTile] = useState<{ svg: string; img: HTMLImageElement } | null>(null);

  useEffect(() => {
    const img = new Image();
    let live = true;
    img.onload = () => live && setTile({ svg, img });
    img.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
    return () => {
      live = false;
    };
  }, [svg]);

  const draw = useCallback<Draw>(
    (g, w, h) => {
      if (!tile) return;
      g.fillStyle = g.createPattern(tile.img, "repeat")!;
      g.fillRect(0, 0, w, h);
    },
    [tile],
  );
  const css = patternCss(svg, scale);

  return (
    <Generator
      draw={draw}
      width={size.w}
      height={size.h}
      name={`pattern-${kind}`}
      below={
        <Panel title={c.css} actions={<><CopyButton text={css} /><Button onClick={() => downloadFile(new Blob([svg], { type: "image/svg+xml" }), `pattern-${kind}.svg`)}>{c.svg}</Button></>}>
          <code className="block max-h-40 overflow-auto font-mono text-xs break-all">{css}</code>
        </Panel>
      }
      controls={
        <>
          <Choice<PatternKind> label={c.kind} value={kind} onChange={setKind} options={PATTERN_KINDS.map((v) => ({ value: v, label: c[v] }))} />
          <Slider label={c.scale} value={scale} min={8} max={160} display={(v) => `${v} px`} onChange={setScale} />
          <Slider label={c.stroke} value={stroke} min={0.5} max={8} step={0.5} onChange={setStroke} />
          <ColorField label={c.fg} value={fg} onChange={setFg} />
          <Toggle label={c.transparent} checked={transparent} onChange={setTransparent} />
          {!transparent && <ColorField label={c.bg} value={bg} onChange={setBg} />}
          <SizeControls size={size} onChange={setSize} />
        </>
      }
    />
  );
}
