"use client";

import { useCallback, useState } from "react";
import { useI18n } from "@/i18n/client";
import { downloadFile } from "@/core/files";
import { Choice, ColorField, Slider, TextField } from "@/components/tool/controls";
import { Button } from "@/components/ui/Button";
import { faviconPack } from "../_lib/favicon";
import { Generator, type Draw } from "../_lib/Generator";
import { FontChoice } from "../_lib/TextControls";
import { FONTS, type FontKey } from "../_lib/text";
import { createZip } from "../_lib/zip";

type Shape = "square" | "rounded" | "circle";
const copy = {
  tr: { text: "Harf ya da emoji", shape: "Şekil", square: "Kare", rounded: "Yuvarlatılmış", circle: "Daire", bg: "Arka plan", fg: "Yazı rengi", size: "Yazı boyutu", name: "Site adı", pack: "Favicon paketini indir (ZIP)", hint: "1–2 harf en okunaklı sonucu verir; emoji de olur." },
  en: { text: "Letters or emoji", shape: "Shape", square: "Square", rounded: "Rounded", circle: "Circle", bg: "Background", fg: "Text colour", size: "Text size", name: "Site name", pack: "Download favicon pack (ZIP)", hint: "1–2 letters read best; emoji work too." },
};

export default function TextFavicon() {
  const c = copy[useI18n().locale];
  const [text, setText] = useState("S");
  const [shape, setShape] = useState<Shape>("rounded");
  const [bg, setBg] = useState("#ff5b1f");
  const [fg, setFg] = useState("#ffffff");
  const [font, setFont] = useState<FontKey>("sans");
  const [size, setSize] = useState(62);
  const [name, setName] = useState("");

  const draw = useCallback<Draw>(
    (g, w) => {
      g.fillStyle = bg;
      g.beginPath();
      if (shape === "circle") g.arc(w / 2, w / 2, w / 2, 0, Math.PI * 2);
      else g.roundRect(0, 0, w, w, shape === "rounded" ? w * 0.22 : 0);
      g.fill();
      g.fillStyle = fg;
      g.font = `700 ${(w * size) / 100}px ${FONTS[font]}`;
      g.textAlign = "center";
      g.textBaseline = "middle";
      const m = g.measureText(text);
      // centre on the glyphs' real box, not the font's line box
      const dy = (m.actualBoundingBoxAscent - m.actualBoundingBoxDescent) / 2;
      g.fillText(text, w / 2, w / 2 + dy);
    },
    [text, shape, bg, fg, font, size],
  );

  const pack = async () => {
    const master = new OffscreenCanvas(512, 512);
    draw(master.getContext("2d")!, 512, 512);
    const files = await faviconPack(master, bg, name || "My site");
    downloadFile(await createZip(files), "favicon.zip");
  };

  return (
    <Generator
      draw={draw}
      width={512}
      height={512}
      name="favicon"
      formats={["image/png"]}
      controls={
        <>
          <TextField label={c.text} hint={c.hint} value={text} onChange={(v) => setText([...v].slice(0, 3).join(""))} />
          <Choice<Shape> label={c.shape} value={shape} onChange={setShape} options={(["square", "rounded", "circle"] as const).map((v) => ({ value: v, label: c[v] }))} />
          <ColorField label={c.bg} value={bg} onChange={setBg} />
          <ColorField label={c.fg} value={fg} onChange={setFg} />
          <FontChoice value={font} onChange={setFont} />
          <Slider label={c.size} value={size} min={20} max={90} display={(v) => `%${v}`} onChange={setSize} />
          <TextField label={c.name} value={name} placeholder="Stayin" onChange={setName} />
          <Button className="w-full" variant="primary" onClick={pack}>{c.pack}</Button>
        </>
      }
    />
  );
}
