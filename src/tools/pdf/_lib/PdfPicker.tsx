"use client";

import { useState } from "react";
import { takeHandoff } from "@/core/handoff";
import { Dropzone } from "@/components/tool/Dropzone";

/** One-PDF tools: the file comes from a drop or from the previous tool in a chain. */
export function usePdfInput(toolId: string) {
  const [file, setFile] = useState<File | null>(() => takeHandoff(toolId)?.[0] ?? null);
  const picker = <Dropzone accepts={["application/pdf"]} onFiles={(f) => setFile(f[0])} />;
  return { file, setFile, picker };
}
