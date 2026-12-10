"use client";

import { useEffect, useRef, useState } from "react";
import { useI18n } from "@/i18n/client";
import { CopyButton } from "@/components/ui/CopyButton";
import type { ToolUiProps } from "@/components/tool/types";
import { rgbToHsl, toHex } from "../_lib/analyze";
import { loadPixels, Panel, ToolLayout, useImages } from "../_lib/ImageInput";
import type { Img, RGB } from "../_lib/pixels";

const copy = {
  tr: { hint: "Rengini almak istediğin noktaya tıkla. Fareyi gezdirirken altta canlı önizleme görünür.", picked: "Seçilen renkler", empty: "Henüz renk seçmedin.", hover: "İmlecin altındaki renk" },
  en: { hint: "Click the spot whose colour you want. A live preview follows the pointer.", picked: "Picked colours", empty: "No colours picked yet.", hover: "Colour under the pointer" },
};

function Values({ rgb }: { rgb: RGB }) {
  const [h, s, l] = rgbToHsl(rgb);
  const vals = [toHex(rgb).toUpperCase(), `rgb(${rgb.join(", ")})`, `hsl(${h} ${s}% ${l}%)`];
  return (
    <ul className="space-y-1.5">
      {vals.map((v) => (
        <li key={v} className="flex items-center justify-between gap-2">
          <span className="font-mono text-sm">{v}</span>
          <CopyButton compact text={v} />
        </li>
      ))}
    </ul>
  );
}

export default function ImageColorPicker({ toolId }: ToolUiProps) {
  const c = copy[useI18n().locale];
  const { files, setFiles, picker } = useImages(toolId);
  const file = files[0];
  const canvas = useRef<HTMLCanvasElement>(null);
  const [img, setImg] = useState<{ file: File; px: Img } | null>(null);
  const [hover, setHover] = useState<RGB | null>(null);
  const [picked, setPicked] = useState<RGB[]>([]);

  useEffect(() => {
    if (!file) return;
    let live = true;
    loadPixels(file, 2000).then((px) => live && setImg({ file, px }));
    return () => {
      live = false;
    };
  }, [file]);

  const px = img && file && img.file === file ? img.px : null;
  useEffect(() => {
    if (!px || !canvas.current) return;
    canvas.current.width = px.width;
    canvas.current.height = px.height;
    canvas.current.getContext("2d")!.putImageData(new ImageData(new Uint8ClampedArray(px.data), px.width, px.height), 0, 0);
  }, [px]);

  if (!file) return picker;
  const at = (e: React.MouseEvent<HTMLCanvasElement>): RGB | null => {
    if (!px) return null;
    const r = e.currentTarget.getBoundingClientRect();
    const x = Math.min(px.width - 1, Math.floor(((e.clientX - r.left) / r.width) * px.width));
    const y = Math.min(px.height - 1, Math.floor(((e.clientY - r.top) / r.height) * px.height));
    const o = (y * px.width + x) * 4;
    return [px.data[o], px.data[o + 1], px.data[o + 2]];
  };

  return (
    <ToolLayout
      onReset={() => {
        setFiles([]);
        setPicked([]);
      }}
      aside={
        <>
          <p className="text-graphite text-sm">{c.hint}</p>
          {hover && (
            <div>
              <p className="mb-2 text-sm font-medium">{c.hover}</p>
              <div className="mb-2 h-12 rounded-[10px] border-[1.5px] border-ink" style={{ background: toHex(hover) }} />
              <Values rgb={hover} />
            </div>
          )}
        </>
      }
    >
      <div className="mat flex justify-center rounded-[12px] border-[1.5px] border-ink bg-chalk p-4">
        <canvas
          ref={canvas}
          className="max-h-[60vh] max-w-full cursor-crosshair"
          onPointerMove={(e) => setHover(at(e))}
          onClick={(e) => {
            const v = at(e);
            if (v) setPicked((p) => [v, ...p.filter((x) => toHex(x) !== toHex(v))].slice(0, 12));
          }}
        />
      </div>
      <Panel title={c.picked}>
        {!picked.length ? (
          <p className="text-graphite text-sm">{c.empty}</p>
        ) : (
          <ul className="grid gap-3 sm:grid-cols-2">
            {picked.map((rgb) => (
              <li key={toHex(rgb)} className="flex gap-3 rounded-[10px] border-[1.5px] border-ink bg-paper p-2">
                <div className="w-14 shrink-0 rounded-[8px] border-[1.5px] border-ink" style={{ background: toHex(rgb) }} />
                <div className="min-w-0 flex-1"><Values rgb={rgb} /></div>
              </li>
            ))}
          </ul>
        )}
      </Panel>
    </ToolLayout>
  );
}
