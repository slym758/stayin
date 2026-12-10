"use client";

import { OpTool } from "@/components/tool/OpTool";
import type { ToolUiProps } from "@/components/tool/types";

export default function Ui({ toolId }: ToolUiProps) {
  return <OpTool toolId={toolId} op={"cursive-text-generator"} />;
}
