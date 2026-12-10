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
          <Choice label={tr ? "Kâğıt" : "Paper"} value={o.sheet} onChange={set("sheet")} options={(["A4", "A3", "Letter"] as Sheet[]).map((v) => ({ value: v, label: v }))} />
          <p className="text-graphite text-sm">{tr ? "Çift taraflı, kısa kenardan çevirerek yazdır; kâğıtları ortadan katlayıp zımbala." : "Print double-sided, flipping on the short edge; fold the stack in half and staple."}</p>
        </>
      }
    />
  );
}
