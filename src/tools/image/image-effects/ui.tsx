"use client";

import type { ToolUiProps } from "@/components/tool/types";
import { EffectTool } from "../_lib/EffectTool";

export default function Ui({ toolId }: ToolUiProps) {
  return <EffectTool toolId={toolId} effects={["grayscale","sepia","invert","duotone","posterize","threshold","emboss","edges","sketch","halftone","pixelate","colorize","vignette","grain","blur","sharpen","gamma","hue","solarize","rgbsplit","scanlines"]} />;
}
