"use client";

import { FileTool } from "@/components/tool/FileTool";
import type { ToolUiProps } from "@/components/tool/types";

export default function Ui({ toolId }: ToolUiProps) {
  return <FileTool toolId={toolId} options={{}} controls={null} />;
}
