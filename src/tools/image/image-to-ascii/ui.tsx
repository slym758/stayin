"use client";

import { useEffect, useState } from "react";
import { useI18n } from "@/i18n/client";
import { downloadFile, renameFor } from "@/core/files";
import { Choice, Slider, Toggle } from "@/components/tool/controls";
import { Button } from "@/components/ui/Button";
import { CopyButton } from "@/components/ui/CopyButton";
import type { ToolUiProps } from "@/components/tool/types";
import { toAscii, type AsciiSet } from "../_lib/analyze";
import { loadPixels, Panel, ToolLayout, useImages } from "../_lib/ImageInput";
import type { Img } from "../_lib/pixels";

const copy = {
  tr: { width: "Genişlik (karakter)", set: "Karakter seti", standard: "Standart", detailed: "Ayrıntılı", blocks: "Bloklar", binary: "0 ve 1", invert: "Koyu zemin için ters çevir", txt: "TXT indir", dark: "Koyu önizleme" },
  en: { width: "Width (characters)", set: "Character set", standard: "Standard", detailed: "Detailed", blocks: "Blocks", binary: "0s and 1s", invert: "Invert for dark backgrounds", txt: "Download TXT", dark: "Dark preview" },
};

export default function ImageToAscii({ toolId }: ToolUiProps) {
  const c = copy[useI18n().locale];
  const { files, setFiles, picker } = useImages(toolId);
  const file = files[0];
  const [cols, setCols] = useState(100);
  const [set, setSet] = useState<AsciiSet>("standard");
  const [invert, setInvert] = useState(false);
  const [px, setPx] = useState<{ file: File; img: Img } | null>(null);
  useEffect(() => {
    if (!file) return;
    let live = true;
    loadPixels(file, 1200).then((img) => live && setPx({ file, img }));
    return () => {
      live = false;
    };
  }, [file]);

  if (!file) return picker;
  const art = px?.file === file ? toAscii(px.img, cols, set, invert) : "";
  return (
    <ToolLayout
      onReset={() => setFiles([])}
      aside={
        <>
          <Slider label={c.width} value={cols} min={20} max={240} step={5} onChange={setCols} />
          <Choice<AsciiSet> label={c.set} value={set} onChange={setSet} options={(["standard", "detailed", "blocks", "binary"] as const).map((v) => ({ value: v, label: c[v] }))} />
          <Toggle label={c.invert} checked={invert} onChange={setInvert} />
          <Button className="w-full" variant="primary" disabled={!art} onClick={() => downloadFile(new Blob([art], { type: "text/plain" }), renameFor(file.name, "text/plain", "-ascii"))}>{c.txt}</Button>
        </>
      }
    >
      <Panel actions={<CopyButton text={art} />}>
        <div className={`overflow-auto rounded-[10px] border-[1.5px] border-ink p-3 ${invert ? "bg-[#1A1915] text-[#F3EEE4]" : "bg-white text-[#1A1915]"}`}>
          <pre className="font-mono leading-[1.05]" style={{ fontSize: `${Math.max(4, Math.min(12, 900 / cols))}px` }}>{art}</pre>
        </div>
      </Panel>
    </ToolLayout>
  );
}
