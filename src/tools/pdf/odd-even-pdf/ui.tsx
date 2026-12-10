"use client";

import { useState } from "react";
import { useI18n } from "@/i18n/client";
import { FileTool } from "@/components/tool/FileTool";
import { Choice } from "@/components/tool/controls";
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
          <Choice label={tr ? "Sayfalar" : "Pages"} value={o.which} onChange={set("which")} options={[{ value: "odd", label: tr ? "Tek (1, 3, 5…)" : "Odd (1, 3, 5…)" }, { value: "even", label: tr ? "Çift (2, 4, 6…)" : "Even (2, 4, 6…)" }]} />
        </>
      }
    />
  );
}
