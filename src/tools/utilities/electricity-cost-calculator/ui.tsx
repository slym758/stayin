"use client";

import { CalcTool } from "@/components/tool/CalcTool";
import { CALCS } from "@/calc/everyday";

export default function Ui() {
  return <CalcTool calc={CALCS["electricity-cost-calculator"]} />;
}
