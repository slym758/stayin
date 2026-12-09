"use client";

import type { ToolUiProps } from "@/components/tool/types";
import RedactImage from "../redact-image/ui";

export default function Ui({ toolId }: ToolUiProps) {
  return <RedactImage toolId={toolId} initial="pixelate" />;
}
