"use client";

import type { ToolUiProps } from "@/components/tool/types";
import { ConvertTool } from "../_lib/ConvertTool";

export default function Ui({ toolId }: ToolUiProps) {
  return <ConvertTool toolId={toolId} to="image/webp" />;
}
