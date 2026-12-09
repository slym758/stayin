"use client";

import type { ToolUiProps } from "@/components/tool/types";
import { BatchTool } from "../_lib/BatchTool";

export default function Ui({ toolId }: ToolUiProps) {
  return <BatchTool toolId={toolId} initial={{ maxSide: 1920, format: "keep", quality: 0.85, suffix: "" }} />;
}
