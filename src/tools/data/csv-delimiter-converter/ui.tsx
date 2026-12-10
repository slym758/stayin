"use client";

import { OpTool } from "@/components/tool/OpTool";
import type { ToolUiProps } from "@/components/tool/types";
import { OPS } from "@/ops/data";

export default function Ui({ toolId }: ToolUiProps) {
  return <OpTool toolId={toolId} op={OPS["csv-delimiter-converter"]} />;
}
