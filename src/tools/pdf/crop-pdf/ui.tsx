"use client";

import { useState } from "react";
import { useI18n } from "@/i18n/client";
import { FileTool } from "@/components/tool/FileTool";
import { Slider, TextField } from "@/components/tool/controls";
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
          {(["top", "right", "bottom", "left"] as const).map((k) => <Slider key={k} label={{ top: tr ? "Üst" : "Top", right: tr ? "Sağ" : "Right", bottom: tr ? "Alt" : "Bottom", left: tr ? "Sol" : "Left" }[k]} value={o[k]} min={0} max={80} display={(v) => `${v} mm`} onChange={set(k)} />)}
          <TextField label={tr ? "Yalnız bu sayfalar (boş: hepsi)" : "Only these pages (empty: all)"} placeholder="1-3" mono value={o.ranges} onChange={set("ranges")} />
        </>
      }
    />
  );
}
