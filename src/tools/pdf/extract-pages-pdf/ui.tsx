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
          <TextField label={tr ? "Alınacak sayfalar" : "Pages to keep"} hint={tr ? "Örnek: 1-3, 7, 10-  · seçilenler tek PDF'te birleşir" : "Example: 1-3, 7, 10-  · selected pages go into one PDF"} placeholder="1-3, 7" mono value={o.ranges} onChange={set("ranges")} />
        </>
      }
    />
  );
}
