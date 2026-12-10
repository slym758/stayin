"use client";

import { useState } from "react";
import { useI18n } from "@/i18n/client";
import { FileTool } from "@/components/tool/FileTool";
import { TextField } from "@/components/tool/controls";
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
          <TextField label={tr ? "Silinecek sayfalar" : "Pages to delete"} hint={tr ? "Örnek: 2, 5-7, 12-" : "Example: 2, 5-7, 12-"} placeholder="2, 5-7" mono value={o.ranges} onChange={set("ranges")} />
        </>
      }
    />
  );
}
