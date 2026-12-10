"use client";

import { useState } from "react";
import { useI18n } from "@/i18n/client";
import { FileTool } from "@/components/tool/FileTool";
import { Choice, Slider, Toggle } from "@/components/tool/controls";
import type { ToolUiProps } from "@/components/tool/types";

const copy = {
  tr: { key: "Perde rengi", green: "Yeşil", blue: "Mavi", strength: "Güç", softness: "Kenar yumuşaklığı", spill: "Yeşil yansımayı temizle", note: "Perde ne kadar düz ve iyi aydınlatılmışsa sonuç o kadar temiz olur. Saç gibi ince kenarlar için yumuşaklığı artır." },
  en: { key: "Screen colour", green: "Green", blue: "Blue", strength: "Strength", softness: "Edge softness", spill: "Remove colour spill", note: "The flatter and better lit the screen, the cleaner the result. Raise softness for fine edges like hair." },
};

export default function GreenScreen({ toolId }: ToolUiProps) {
  const c = copy[useI18n().locale];
  const [key, setKey] = useState<"green" | "blue">("green");
  const [strength, setStrength] = useState(60);
  const [softness, setSoftness] = useState(12);
  const [spill, setSpill] = useState(true);
  return (
    <FileTool
      toolId={toolId}
      options={{ key, strength, softness, spill }}
      controls={
        <>
          <Choice label={c.key} value={key} onChange={setKey} options={[{ value: "green", label: c.green }, { value: "blue", label: c.blue }]} />
          <Slider label={c.strength} value={strength} min={0} max={100} onChange={setStrength} />
          <Slider label={c.softness} value={softness} min={1} max={50} onChange={setSoftness} />
          <Toggle label={c.spill} checked={spill} onChange={setSpill} />
          <p className="text-graphite text-sm">{c.note}</p>
        </>
      }
    />
  );
}
