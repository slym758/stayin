"use client";

import { useState } from "react";
import { useI18n } from "@/i18n/client";
import { FileTool } from "@/components/tool/FileTool";
import { Choice } from "@/components/tool/controls";
import type { ToolUiProps } from "@/components/tool/types";

export default function Ui({ toolId }: ToolUiProps) {
  const tr = useI18n().locale === "tr";
  const [speed, setSpeed] = useState(1.25);
  return (
    <FileTool toolId={toolId} options={{ speed }} controls={<>
      <Choice label={tr ? "Hız" : "Speed"} value={speed} onChange={setSpeed} options={[0.5, 0.75, 0.9, 1.1, 1.25, 1.5, 2].map((v) => ({ value: v, label: `${v}×` }))} />
      <p className="text-graphite text-sm">{tr ? "Kaset gibi: hızlanınca ses incelir, yavaşlayınca kalınlaşır." : "Like tape: faster sounds higher, slower sounds deeper."}</p>
    </>} />
  );
}
