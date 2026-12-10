"use client";

import { useState } from "react";
import { useI18n } from "@/i18n/client";
import { FileTool } from "@/components/tool/FileTool";
import { Choice } from "@/components/tool/controls";
import type { ToolUiProps } from "@/components/tool/types";
import type { Sheet } from "../_lib/ops";
import mod, { type Opts } from "./run";

export default function Ui({ toolId }: ToolUiProps) {
  const tr = useI18n().locale === "tr";
  const [o, setO] = useState<Opts>(mod.defaults);
  const set = <K extends keyof Opts>(k: K) => (v: Opts[K]) => setO((p) => ({ ...p, [k]: v }));
  return (
    <FileTool
      toolId={toolId}
      options={{ ...o }}
      controls={
        <>
          <Choice label={tr ? "Hedef kâğıt" : "Target paper"} value={o.sheet} onChange={set("sheet")} options={(["A4", "A3", "A5", "Letter", "Legal"] as Sheet[]).map((v) => ({ value: v, label: v }))} />
          <Choice label={tr ? "Yön" : "Orientation"} value={o.orientation} onChange={set("orientation")} options={[{ value: "auto", label: tr ? "Sayfaya göre" : "Match page" }, { value: "portrait", label: tr ? "Dikey" : "Portrait" }, { value: "landscape", label: tr ? "Yatay" : "Landscape" }]} />
        </>
      }
    />
  );
}
