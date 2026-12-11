"use client";

import { useState } from "react";
import { useI18n } from "@/i18n/client";
import { FileTool } from "@/components/tool/FileTool";
import { Slider } from "@/components/tool/controls";
import type { ToolUiProps } from "@/components/tool/types";
import mod, { type Opts } from "./run";

export default function Ui({ toolId }: ToolUiProps) {
  const tr = useI18n().locale === "tr";
  const [o, setO] = useState<Opts>(mod.defaults);
  return (
    <FileTool
      toolId={toolId}
      options={{ ...o }}
      controls={
        <>
          <Slider label={tr ? "Boş sayılma eşiği (‰ mürekkep)" : "Blank threshold (‰ ink)"} min={0.5} max={20} step={0.5} value={o.sensitivity} onChange={(v) => setO({ sensitivity: v })} />
          <p className="text-graphite text-sm">{tr ? "Sayfanın bu binde birinden azı mürekkepliyse sayfa boş sayılır ve silinir. Taranmış belgelerde lekeler yüzünden boş sayfalar kalıyorsa eşiği artır." : "A page is treated as blank and removed when less than this per-mille has ink. Raise it if scanned blanks with specks are kept."}</p>
        </>
      }
    />
  );
}
