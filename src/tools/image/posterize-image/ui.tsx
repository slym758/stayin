"use client";

import type { ToolUiProps } from "@/components/tool/types";
import { EffectTool } from "../_lib/EffectTool";

export default function Ui({ toolId }: ToolUiProps) {
  return <EffectTool toolId={toolId} effects={["posterize"]} />;
}
