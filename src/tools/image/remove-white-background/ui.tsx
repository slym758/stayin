"use client";

import type { ToolUiProps } from "@/components/tool/types";
import RemoveBackgroundColor from "../remove-background-color/ui";

export default function Ui({ toolId }: ToolUiProps) {
  return <RemoveBackgroundColor toolId={toolId} initial={{ color: "#ffffff", tolerance: 8, contiguous: false }} />;
}
