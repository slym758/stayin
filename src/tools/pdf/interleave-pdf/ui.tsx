"use client";

import { useState } from "react";
import { useI18n } from "@/i18n/client";
import { FileTool } from "@/components/tool/FileTool";
import { Toggle } from "@/components/tool/controls";
import type { ToolUiProps } from "@/components/tool/types";

export default function Ui({ toolId }: ToolUiProps) {
  const tr = useI18n().locale === "tr";
  const [reverseBacks, setReverse] = useState(true);
  return (
    <FileTool
      toolId={toolId}
      reorder
      options={{ reverseBacks }}
      controls={
        <>
          <p className="text-graphite text-sm">{tr ? "Sıra: önce ön yüzler, sonra arka yüzler. Okla yerlerini değiştirebilirsin." : "Order: fronts first, then backs. Use the arrows to swap them."}</p>
          <Toggle label={tr ? "Arka yüzler ters sırayla taranmış" : "Backs were scanned in reverse order"} checked={reverseBacks} onChange={setReverse} />
        </>
      }
    />
  );
}
