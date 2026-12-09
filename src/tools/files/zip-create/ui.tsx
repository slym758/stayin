"use client";

import { useState } from "react";
import { useI18n } from "@/i18n/client";
import { FileTool } from "@/components/tool/FileTool";
import { Choice, TextField } from "@/components/tool/controls";
import type { ToolUiProps } from "@/components/tool/types";

const copy = {
  tr: { name: "Arşiv adı", level: "Sıkıştırma", fast: "Hızlı", normal: "Normal", max: "En küçük" },
  en: { name: "Archive name", level: "Compression", fast: "Fast", normal: "Normal", max: "Smallest" },
};

export default function ZipCreate({ toolId }: ToolUiProps) {
  const c = copy[useI18n().locale];
  const [name, setName] = useState("archive");
  const [level, setLevel] = useState<0 | 6 | 9>(6);
  return (
    <FileTool
      toolId={toolId}
      reorder
      compareSizes={false}
      options={{ name, level }}
      controls={
        <>
          <TextField label={c.name} value={name} onChange={setName} />
          <Choice label={c.level} value={level} onChange={setLevel} options={[{ value: 0, label: c.fast }, { value: 6, label: c.normal }, { value: 9, label: c.max }]} />
        </>
      }
    />
  );
}
