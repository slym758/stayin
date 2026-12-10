"use client";

import { useEffect, useState } from "react";
import QRCode from "qrcode";
import { useI18n } from "@/i18n/client";
import { downloadFile } from "@/core/files";
import { Choice, Slider } from "@/components/tool/controls";
import { Button } from "@/components/ui/Button";

type Level = "L" | "M" | "Q" | "H";
const copy = {
  tr: { size: "Boyut", level: "Hata düzeltme", fg: "Renk", bg: "Arka plan", tooLong: "Bu kadar uzun bir içerik QR koda sığmıyor", payload: "Kodun içeriği" },
  en: { size: "Size", level: "Error correction", fg: "Color", bg: "Background", tooLong: "That much content does not fit in a QR code", payload: "Encoded content" },
};

/** Two-column layout: the form on the left, a live QR preview with style options and downloads on the right. */
export function QrBox({ payload, empty, file = "qr", children }: { payload: string; empty: string; file?: string; children: React.ReactNode }) {
  const c = copy[useI18n().locale];
  const [size, setSize] = useState(512);
  const [level, setLevel] = useState<Level>("M");
  const [fg, setFg] = useState("#1a1915");
  const [bg, setBg] = useState("#ffffff");
  const [svg, setSvg] = useState("");
  const [error, setError] = useState("");
  const opts = { errorCorrectionLevel: level, margin: 2, color: { dark: fg, light: bg } };

  useEffect(() => {
    let live = true;
    if (!payload) return;
    QRCode.toString(payload, { ...opts, type: "svg" })
      .then((s) => live && (setSvg(s), setError("")))
      .catch(() => live && setError(c.tooLong));
    return () => { live = false; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [payload, level, fg, bg, c.tooLong]);

  const png = async () => {
    const url = await QRCode.toDataURL(payload, { ...opts, width: size });
    downloadFile(await (await fetch(url)).blob(), `${file}.png`);
  };

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
      <div className="space-y-4">
        {children}
        <div className="flex flex-wrap items-end gap-x-6 gap-y-3">
          <Choice label={c.level} value={level} onChange={setLevel} options={(["L", "M", "Q", "H"] as const).map((v) => ({ value: v, label: v }))} />
          <label className="text-sm font-medium">{c.fg}<input type="color" value={fg} onChange={(e) => setFg(e.currentTarget.value)} className="border-ink mt-1 block size-10 rounded-[10px] border-[1.5px]" /></label>
          <label className="text-sm font-medium">{c.bg}<input type="color" value={bg} onChange={(e) => setBg(e.currentTarget.value)} className="border-ink mt-1 block size-10 rounded-[10px] border-[1.5px]" /></label>
        </div>
        <Slider label={c.size} value={size} min={128} max={2048} step={64} display={(v) => `${v} px`} onChange={setSize} />
        {payload && (
          <details className="text-sm"><summary className="text-graphite cursor-pointer">{c.payload}</summary><pre className="mt-1 overflow-auto rounded-[10px] border-[1.5px] border-ink/30 bg-chalk p-3 font-mono text-xs whitespace-pre-wrap">{payload}</pre></details>
        )}
      </div>
      <div className="space-y-3">
        <div className="border-ink grid aspect-square place-items-center overflow-hidden rounded-[14px] border-[1.5px] bg-white">
          {!payload ? <p className="text-graphite p-4 text-center text-sm">{empty}</p>
            : error ? <p role="alert" className="text-danger p-4 text-center text-sm">{error}</p>
            // The SVG is generated locally by the qrcode library from the user's own input.
            : <div className="size-full [&>svg]:size-full" dangerouslySetInnerHTML={{ __html: svg }} />}
        </div>
        <div className="grid grid-cols-2 gap-2">
          <Button variant="primary" disabled={!payload || !!error} onClick={() => void png()}>PNG</Button>
          <Button disabled={!payload || !!error} onClick={() => downloadFile(new Blob([svg], { type: "image/svg+xml" }), `${file}.svg`)}>SVG</Button>
        </div>
      </div>
    </div>
  );
}
