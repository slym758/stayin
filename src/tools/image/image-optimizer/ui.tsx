"use client";

import type { ToolUiProps } from "@/components/tool/types";
import { BatchTool } from "../_lib/BatchTool";

export default function Ui({ toolId }: ToolUiProps) {
  return <BatchTool toolId={toolId} simple initial={{ maxSide: 1920, format: "image/webp", quality: 0.8, suffix: "" }} />;
}
