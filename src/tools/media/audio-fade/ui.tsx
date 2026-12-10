"use client";

import { useState } from "react";
import { useI18n } from "@/i18n/client";
import { FileTool } from "@/components/tool/FileTool";
import { Choice, Slider } from "@/components/tool/controls";
import type { ToolUiProps } from "@/components/tool/types";

export default function Ui({ toolId }: ToolUiProps) {
  const tr = useI18n().locale === "tr";
  const [fadeIn, setIn] = useState(2);
  const [fadeOut, setOut] = useState(3);
  const [curve, setCurve] = useState<"linear" | "exp">("exp");
  return (
    <FileTool toolId={toolId} options={{ fadeIn, fadeOut, curve }} controls={<>
      <Slider label={tr ? "Giriş" : "Fade in"} value={fadeIn} min={0} max={15} step={0.5} display={(v) => `${v} s`} onChange={setIn} />
      <Slider label={tr ? "Çıkış" : "Fade out"} value={fadeOut} min={0} max={15} step={0.5} display={(v) => `${v} s`} onChange={setOut} />
      <Choice label={tr ? "Eğri" : "Curve"} value={curve} onChange={setCurve} options={[{ value: "exp", label: tr ? "Doğal" : "Natural" }, { value: "linear", label: tr ? "Doğrusal" : "Linear" }]} />
    </>} />
  );
}
