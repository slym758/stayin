"use client";

import { OpTool } from "@/components/tool/OpTool";
import type { ToolUiProps } from "@/components/tool/types";
import { OPS } from "@/ops/text";

export default function Ui({ toolId }: ToolUiProps) {
  return <OpTool toolId={toolId} op={OPS["cursive-text-generator"]} />;
}
