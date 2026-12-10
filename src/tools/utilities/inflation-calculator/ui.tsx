"use client";

import { CalcTool } from "@/components/tool/CalcTool";
import { CALCS } from "@/calc/finance";

export default function Ui() {
  return <CalcTool calc={CALCS["inflation-calculator"]} />;
}
