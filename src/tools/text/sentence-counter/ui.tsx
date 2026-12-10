"use client";

import type { ToolUiProps } from "@/components/tool/types";
import { StatsTool } from "../_lib/StatsTool";

export default function Ui({ toolId }: ToolUiProps) {
  return <StatsTool toolId={toolId} focus={["sentences","avgSentenceWords","longestSentenceWords","words"]} />;
}
