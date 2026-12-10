"use client";

import { useState } from "react";
import { useI18n } from "@/i18n/client";
import { FileTool } from "@/components/tool/FileTool";
import { Slider, Choice } from "@/components/tool/controls";
import type { ToolUiProps } from "@/components/tool/types";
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
          <Slider label={tr ? "Kopya sayısı" : "Copies"} value={o.times} min={2} max={10} onChange={set("times")} />
          <Choice label={tr ? "Sıra" : "Order"} value={o.mode} onChange={set("mode")} options={[{ value: "each", label: tr ? "Her sayfa art arda (1,1,2,2)" : "Each page in turn (1,1,2,2)" }, { value: "whole", label: tr ? "Bütün belge (1,2,1,2)" : "Whole document (1,2,1,2)" }]} />
        </>
      }
    />
  );
}
