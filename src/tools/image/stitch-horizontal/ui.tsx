"use client";

import type { ToolUiProps } from "@/components/tool/types";
import CombineImages from "../combine-images/ui";

export default function Ui({ toolId }: ToolUiProps) {
  return <CombineImages toolId={toolId} initial="horizontal" />;
}
