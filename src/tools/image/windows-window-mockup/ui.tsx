"use client";

import type { ToolUiProps } from "@/components/tool/types";
import ScreenshotStudio from "../screenshot-studio/ui";

export default function Ui({ toolId }: ToolUiProps) {
  return <ScreenshotStudio toolId={toolId} initial="windows" />;
}
