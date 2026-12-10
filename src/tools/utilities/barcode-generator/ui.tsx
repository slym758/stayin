"use client";

import { useMemo, useState } from "react";
import { useI18n } from "@/i18n/client";
import { downloadFile } from "@/core/files";
import { Choice, Slider, TextField, Toggle } from "@/components/tool/controls";
import { Button } from "@/components/ui/Button";
import { ErrorNote } from "@/components/tool/Panels";
import { encode, toSvg, type Symbology } from "./barcode";

const SAMPLE: Record<Symbology, string> = { ean13: "869012345678", ean8: "9638507", upca: "03600029145", code128: "STAYIN-2026" };

export default function BarcodeGenerator() {
  const tr = useI18n().locale === "tr";
  const [sym, setSym] = useState<Symbology>("ean13");
  const [value, setValue] = useState(SAMPLE.ean13);
  const [mod, setMod] = useState(3);
  const [height, setHeight] = useState(120);
  const [text, setText] = useState(true);
  const [fg, setFg] = useState("#1a1915"), [bg, setBg] = useState("#ffffff");

  const r = useMemo(() => {
    try {
      const e = encode(sym, value);
      return { e, svg: toSvg(e, { module: mod, height, text, fg, bg }) };
    } catch (err) {
      const m = String((err as Error).message);
      const [k, a] = m.split(":");
      const msg = k === "digits" ? (tr ? "Yalnızca rakam girilebilir." : "Digits only.")
        : k === "length" ? (tr ? `${a} hane gir (kontrol basamağı otomatik eklenir) ya da kontrol basamağıyla birlikte ${Number(a) + 1} hane.` : `Enter ${a} digits (the check digit is added) or ${Number(a) + 1} including it.`)
        : k === "check" ? (tr ? `Kontrol basamağı hatalı; doğrusu ${a} olmalı.` : `Wrong check digit; it should be ${a}.`)
        : k === "char" ? (tr ? `“${a}” Code 128'de kullanılamaz (yalnız ASCII). Türkçe karakterleri İngilizce karşılıklarıyla yaz.` : `“${a}” isn't allowed in Code 128 (ASCII only).`)
        : (tr ? "Bir değer gir." : "Enter a value.");
      return { error: msg };
    }
  }, [sym, value, mod, height, text, fg, bg, tr]);

  const png = async () => {
    if (!r.svg) return;
    const img = new Image();
    img.src = URL.createObjectURL(new Blob([r.svg], { type: "image/svg+xml" }));
    await img.decode();
    const cv = document.createElement("canvas");
    cv.width = img.width; cv.height = img.height;
    cv.getContext("2d")!.drawImage(img, 0, 0);
    URL.revokeObjectURL(img.src);
    cv.toBlob((b) => b && downloadFile(b, `barkod-${r.e!.text}.png`));
  };

  return (
    <div className="space-y-5">
      <Choice label={tr ? "Barkod türü" : "Barcode type"} value={sym} onChange={(s) => { setSym(s); setValue(SAMPLE[s]); }} options={[{ value: "ean13", label: "EAN-13" }, { value: "ean8", label: "EAN-8" }, { value: "upca", label: "UPC-A" }, { value: "code128", label: "Code 128" }]} />
      <TextField label={sym === "code128" ? (tr ? "Metin ya da sayı" : "Text or number") : (tr ? "Rakamlar" : "Digits")} value={value} onChange={setValue} mono />
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Slider label={tr ? "Çizgi kalınlığı" : "Bar width"} value={mod} min={1} max={6} onChange={setMod} display={(v) => `${v} px`} />
        <Slider label={tr ? "Yükseklik" : "Height"} value={height} min={40} max={300} step={10} onChange={setHeight} display={(v) => `${v} px`} />
      </div>
      <div className="flex flex-wrap items-end gap-x-6 gap-y-3">
        <Toggle label={tr ? "Altında yazısı" : "Show text"} checked={text} onChange={setText} />
        <label className="text-sm font-medium">{tr ? "Renk" : "Color"}<input type="color" value={fg} onChange={(e) => setFg(e.currentTarget.value)} className="mt-1 block size-10 rounded-[10px] border-[1.5px] border-ink" /></label>
        <label className="text-sm font-medium">{tr ? "Arka plan" : "Background"}<input type="color" value={bg} onChange={(e) => setBg(e.currentTarget.value)} className="mt-1 block size-10 rounded-[10px] border-[1.5px] border-ink" /></label>
      </div>
      {r.error ? <ErrorNote>{r.error}</ErrorNote> : (
        <>
          {/* SVG built locally from the user's own input by our encoder. */}
          <div className="overflow-auto rounded-[14px] border-[1.5px] border-ink bg-white p-4 text-center [&>svg]:inline-block [&>svg]:max-w-full [&>svg]:h-auto" dangerouslySetInnerHTML={{ __html: r.svg! }} />
          {r.e!.text !== value.replace(/\s|-/g, "") && <p className="text-sm">{tr ? "Kontrol basamağı eklendi: " : "Check digit added: "}<b className="font-mono">{r.e!.text}</b></p>}
          <div className="flex gap-2">
            <Button variant="primary" onClick={() => void png()}>PNG</Button>
            <Button onClick={() => downloadFile(new Blob([r.svg!], { type: "image/svg+xml" }), `barkod-${r.e!.text}.svg`)}>SVG</Button>
          </div>
        </>
      )}
      <p className="text-graphite text-sm">{tr ? "Perakende ürünlerde EAN-13 kullanılır; gerçek bir ürün için numarayı GS1 Türkiye'den alman gerekir. Kargo, envanter ve iç kullanım etiketleri için Code 128 harf ve rakam kabul eder." : "Retail products use EAN-13 (or UPC-A in North America); real product numbers come from GS1. For shipping, inventory and internal labels, Code 128 takes letters and digits."}</p>
    </div>
  );
}
