"use client";

import { CalcTool } from "@/components/tool/CalcTool";
import { CALCS } from "@/calc/screen";

export default function Ui() {
  return <CalcTool calc={CALCS["resolution-calculator"]} />;
}
